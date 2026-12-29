import { defaults, keyFields, type Form } from './uri.ts';

type Draft = 'payment' | 'address' | Form['mode'];
export type Drafts = Partial<Record<Draft, Form>>;

const details: Record<Draft, (keyof Form)[]> = {
	payment: ['token', 'amount', 'asset', 'decimals', 'label', 'note', 'locked'],
	address: [],
	online: keyFields,
	offline: []
};

export function switchDraft(drafts: Drafts, form: Form, type: Form['type'], mode = form.mode) {
	const current = form.type === 'keyreg' ? form.mode : form.type;
	const target = type === 'keyreg' ? mode : type;
	const saved = drafts[target];
	// An offline registration is only an account and a network, so an imported one keeps both.
	const filled =
		saved &&
		((target === 'offline' && saved.imported) ||
			details[target].some((field) => saved[field] !== defaults[field]));
	return {
		drafts: { ...drafts, [current]: { ...form } },
		form: filled
			? { ...saved, mode }
			: { ...defaults, type, mode, address: form.address, network: form.network }
	};
}
