import { keyFields, keyLabels, prefixes, type Form, type KeyField } from './uri.ts';

type Detail = 'address' | KeyField;
type Details = Partial<Pick<Form, Detail | 'network' | 'mode'>>;
const labels = { address: 'Parent address', ...keyLabels };
const details: Detail[] = ['address', ...keyFields];

function parseLink(text: string) {
	const network = (['testnet', 'algorand', 'voi'] as const).find((name) =>
		text.startsWith(prefixes[name])
	);
	if (!network) return null;
	const separator = text.indexOf('?');
	if (separator < 0) return null;
	const address = text.slice(prefixes[network].length, separator);
	const params = new URLSearchParams(text.slice(separator + 1).replaceAll('+', '%2B'));
	if (!params.getAll('type').includes('keyreg')) return null;
	const unsupported = [...new Set(params.keys())].filter(
		(name) => (name !== 'type' && !Object.hasOwn(keyLabels, name)) || params.getAll(name).length > 1
	);
	const fields: Details = { address, network, mode: 'offline' };
	for (const field of keyFields) {
		if (params.has(field)) {
			fields.mode = 'online';
			fields[field] = params.get(field) ?? '';
		}
	}
	return { fields, unsupported };
}

function parseBlocks(text: string) {
	const blocks: Details[] = [];
	let block: Details = {};
	for (const line of text.split(/\r?\n/)) {
		const colon = line.indexOf(':');
		if (colon < 0) continue;
		const label = line.slice(0, colon).trim().replace(/\s+/g, ' ').toLowerCase();
		const field = details.find((name) => labels[name].toLowerCase() === label);
		if ((label === 'participation id' && Object.keys(block).length) || (field && field in block)) {
			blocks.push(block);
			block = {};
		}
		if (field) block[field] = line.slice(colon + 1).trim();
	}
	if (Object.keys(block).length) blocks.push(block);
	return blocks.filter((block) => keyFields.some((field) => block[field]));
}

function lastRound(block: Details) {
	return block.votelst && /^\d+$/.test(block.votelst) ? BigInt(block.votelst) : -1n;
}

export function parsePartkey(input: string) {
	const text = input.trim();
	const link = parseLink(text);
	const blocks = link ? [link.fields] : parseBlocks(text);
	const fields: Details = {
		mode: 'online',
		...blocks.reduce(
			(best, block) => (lastRound(block) > lastRound(best) ? block : best),
			blocks[0]
		)
	};
	const required: Detail[] = fields.mode === 'offline' ? ['address'] : details;
	return {
		fields,
		missing: required.filter((name) => !fields[name]),
		count: blocks.length,
		...(link && { unsupported: link.unsupported })
	};
}
