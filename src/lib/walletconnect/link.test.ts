import assert from 'node:assert/strict';
import test from 'node:test';
import { readLink } from './link.ts';

const topic = 'a'.repeat(64);
const symKey = 'B'.repeat(64);
const pairing = `wc:${topic}@2?relay-protocol=irn&symKey=${symKey}`;

test('pairing links preserve inner escapes after single or double encoding', () => {
	const uri = pairing + '&x=a%2Fb';
	const page = new URL('https://example.com/wc');
	for (const value of [uri, encodeURIComponent(uri)]) {
		page.searchParams.set('uri', value);
		assert.deepEqual(readLink(page.searchParams), { kind: 'pairing', uri });
	}
});

test('links distinguish missing input, invalid URIs and existing session requests', () => {
	const query = 'requestId=123&sessionTopic=Ab9';
	const request = { kind: 'request', uri: 'voi://wc?' + query };
	const invalid = { kind: 'invalid' };
	const cases = [
		[{}, { kind: 'missing' }],
		[{ uri: '%' }, invalid],
		[{ uri: 'plain text' }, invalid],
		[{ uri: 'https://example.com/' }, invalid],
		[{ uri: pairing.replace('@2', '@1') }, invalid],
		[{ uri: pairing.replace(topic, topic.slice(1)) }, invalid],
		[{ uri: pairing.replace(symKey, symKey.slice(1)) }, invalid],
		[{ uri: (pairing + '&x=').padEnd(1001, 'a') }, invalid],
		[{ requestId: '123', sessionTopic: 'Ab9' }, request],
		[{ uri: `wc:${topic}@2/wc?${query}` }, request],
		[{ uri: `wc:${topic}@2?${query}` }, request]
	] as const;
	for (const [params, expected] of cases) {
		assert.deepEqual(readLink(new URLSearchParams(params)), expected);
	}
});
