import { sha512_256 } from './sha512_256.ts';

export const networks = {
	voi: 'Voi',
	algorand: 'Algorand',
	testnet: 'Algorand Testnet'
};
type Network = keyof typeof networks;
export const prefixes = {
	voi: 'voi://',
	algorand: 'algorand://',
	testnet: 'algorand://net:algorand-testnet/'
};

export const keyLabels = {
	votekey: 'Voting key',
	selkey: 'Selection key',
	sprfkey: 'State proof key',
	votefst: 'First round',
	votelst: 'Last round',
	votekd: 'Key dilution'
};
export type KeyField = keyof typeof keyLabels;
export const keyFields = Object.keys(keyLabels) as KeyField[];

export type Form = Record<KeyField, string> & {
	type: 'payment' | 'keyreg' | 'address';
	network: Network;
	address: string;
	amount: string;
	token: 'native' | 'other';
	asset: string;
	decimals: string;
	label: string;
	note: string;
	locked: boolean;
	mode: 'online' | 'offline';
	/** Filled in from a link, not by hand. */
	imported?: boolean;
};

export const defaults: Form = {
	type: 'payment',
	network: 'voi',
	address: '',
	amount: '',
	token: 'native',
	asset: '',
	decimals: '',
	label: '',
	note: '',
	locked: false,
	mode: 'online',
	votekey: '',
	selkey: '',
	sprfkey: '',
	votefst: '',
	votelst: '',
	votekd: ''
};

function validChecksum(address: string) {
	const bytes = new Uint8Array(36);
	let buffer = 0,
		bits = 0,
		index = 0;
	for (const char of address) {
		buffer = (buffer << 5) | 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'.indexOf(char);
		bits += 5;
		if (bits >= 8) {
			bits -= 8;
			bytes[index++] = buffer >> bits;
		}
	}
	const checksum = sha512_256(bytes.subarray(0, 32)).subarray(28);
	return (buffer & 3) === 0 && checksum.every((byte, i) => byte === bytes[i + 32]);
}

type TextField = Exclude<keyof Form, 'type' | 'network' | 'token' | 'locked' | 'mode' | 'imported'>;

export function setField(form: Form, field: TextField, value: string) {
	// Decimals belong to one asset. Kept for another, they would change the amount the payer sees.
	if (field === 'asset' && value !== form.asset) form.decimals = '';
	form[field] = value;
}

type Errors = Partial<Record<keyof Form, string>>;

/** The wallet reads IDs and rounds as JavaScript numbers, so larger ones would change. */
function wholeNumber(value: string) {
	return /^\d+$/.test(value) && Number.isSafeInteger(Number(value));
}

function paymentParams(form: Form, errors: Errors) {
	const params: string[] = [];
	const other = form.token === 'other';
	let decimals = 6;
	if (other) {
		// The wallet reads asset 0 as the network's own token.
		if (!wholeNumber(form.asset) || Number(form.asset) === 0)
			errors.asset = 'Enter a numeric asset ID above 0.';
		if (form.amount || form.decimals) {
			if (!form.decimals) {
				errors.decimals = "Enter this token's decimal places. They set the amount the payer sees.";
			} else if (!/^\d+$/.test(form.decimals) || Number(form.decimals) > 19) {
				errors.decimals = 'Enter a whole number from 0 to 19.';
			} else {
				decimals = Number(form.decimals);
			}
		}
	}
	if (form.amount && !errors.decimals) {
		const [whole, fraction = ''] = form.amount.split('.');
		if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(form.amount)) {
			errors.amount = 'Enter an amount of zero or more, such as 25.5.';
		} else if (fraction.length > decimals) {
			errors.amount =
				decimals === 0
					? 'Enter a whole number.'
					: `Use at most ${decimals} decimal ${decimals === 1 ? 'place' : 'places'}.`;
		} else {
			const units = (whole + fraction.padEnd(decimals, '0')).replace(/^0+(?=\d)/, '');
			if (units.length > 17 || BigInt(units) > 10_000_000_000_000_000n) {
				errors.amount = 'The amount exceeds 10,000,000,000,000,000 base units.';
			} else {
				params.push('amount=' + units);
			}
		}
	}
	if (other) params.push('asset=' + form.asset);
	for (const name of ['label', 'note'] as const) {
		const value = form[name];
		if (!value) continue;
		const limit = name === 'label' ? 100 : 1000;
		if (value.includes('%')) errors[name] = "Voi Wallet can't read a % here yet.";
		else if (/[\uD800-\uDFFF]/u.test(value)) errors[name] = 'Remove the incomplete character.';
		else if (Array.from(value).length > limit) errors[name] = `Use at most ${limit} characters.`;
		else {
			const param = name === 'note' && form.locked ? 'xnote' : name;
			params.push(param + '=' + encodeURIComponent(value));
		}
	}
	return params;
}

function normalizeKey(value: string, length: number) {
	const base64 = value.replaceAll('-', '+').replaceAll('_', '/');
	if (!/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) return;
	try {
		const bytes = atob(base64);
		if (bytes.length === length)
			return btoa(bytes).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
	} catch {
		return;
	}
}

function registrationParams(form: Form, errors: Errors) {
	const params = ['type=keyreg'];
	if (form.mode === 'offline') return params;
	for (const field of ['votekey', 'selkey', 'sprfkey'] as const) {
		const length = field === 'sprfkey' ? 64 : 32;
		const value = normalizeKey(form[field], length);
		if (value) params.push(field + '=' + value);
		else errors[field] = `Enter a ${length}-byte key in base64 or base64url.`;
	}
	for (const field of ['votefst', 'votelst', 'votekd'] as const) {
		if (!wholeNumber(form[field])) errors[field] = 'Enter a whole number.';
		else params.push(field + '=' + form[field]);
	}
	if (!errors.votefst && !errors.votelst && BigInt(form.votefst) >= BigInt(form.votelst)) {
		errors.votelst = 'Last round must be greater than first round.';
	}
	return params;
}

export function buildUri(form: Form) {
	const errors: Errors = {};
	if (!/^[A-Z2-7]{58}$/.test(form.address))
		errors.address = 'Enter a 58-character address using A–Z and 2–7.';
	else if (!validChecksum(form.address))
		errors.address = 'The address checksum is incorrect. Check the address.';

	let params: string[] = [];
	if (form.type === 'payment') params = paymentParams(form, errors);
	if (form.type === 'keyreg') params = registrationParams(form, errors);
	const uri = prefixes[form.network] + form.address + (params.length ? '?' + params.join('&') : '');
	// The escaped URI uses one byte per character. Version 40 at level M holds 2,331 bytes.
	if (uri.length > 2331 && !Object.keys(errors).length) {
		const field = form.type === 'keyreg' ? 'votelst' : form.note ? 'note' : 'asset';
		errors[field] = 'This link is too long for a QR code. Shorten the entry.';
	}
	return { uri: Object.keys(errors).length ? '' : uri, errors };
}

function activeFields(form: Form) {
	const fields: (keyof Form)[] = ['type', 'network', 'address'];
	if (form.type === 'payment') {
		fields.push('token', 'amount', 'label', 'note', 'locked');
		if (form.token === 'other') fields.push('asset', 'decimals');
	}
	if (form.type === 'keyreg') {
		fields.push('mode');
		if (form.mode === 'online') fields.push(...keyFields);
	}
	return fields;
}

export function toFragment(form: Form) {
	const params = new URLSearchParams();
	for (const field of activeFields(form)) {
		if (form[field] !== defaults[field]) params.set(field, String(form[field]));
	}
	return '#' + params.toString();
}

export function fromFragment(hash: string): Form | null {
	if (!hash.startsWith('#')) return null;
	const params = new URLSearchParams(hash.slice(1));
	const form = { ...defaults };
	for (const [name, value] of params) {
		if (!Object.hasOwn(defaults, name) || params.getAll(name).length !== 1) return null;
		if (name === 'locked') {
			if (value !== 'true' && value !== 'false') return null;
			form.locked = value === 'true';
		} else {
			if (name !== 'note' && /[\r\n]/.test(value)) return null;
			Object.assign(form, { [name]: value });
		}
	}
	if (
		!Object.hasOwn(networks, form.network) ||
		!['payment', 'keyreg', 'address'].includes(form.type) ||
		!['native', 'other'].includes(form.token) ||
		!['online', 'offline'].includes(form.mode)
	)
		return null;
	const active = activeFields(form);
	if (Array.from(params.keys()).some((name) => !active.includes(name as keyof Form))) return null;
	return buildUri(form).uri ? form : null;
}
