import assert from 'node:assert/strict';
import test from 'node:test';
import { parsePartkey } from './partkey.ts';

const address = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY5HFKQ';
const fields = {
	address,
	mode: 'online',
	votefst: '100',
	votelst: '3000100',
	votekd: '1733',
	selkey: 'abc+/=',
	votekey: 'def',
	sprfkey: 'ghi'
};
const block = `Participation ID: XYZ
  Parent   ADDRESS :  ${address}
 First round: 100
 Last round:3000100
 Key dilution: 1733
 Selection key: abc+/=
 Voting key: def
 State proof KEY: ghi`;

test('reads participation details with irregular whitespace and case', () => {
	assert.deepEqual(parsePartkey(block), { fields, missing: [], count: 1 });
});

test('selects a complete block by highest last round without mixing fields', () => {
	const older = block.replace(address, 'OTHER').replace('3000100', '900').replace('def', 'old');
	for (const text of [block + '\n' + older, older + '\n\n' + block]) {
		assert.deepEqual(parsePartkey(text), { fields, missing: [], count: 2 });
	}
});

test('a missing address stays missing when a second participation record has one', () => {
	const incomplete = block.replace(/Parent.*\n/, '');
	const older = block.replace('3000100', '900');
	const result = parsePartkey(incomplete + '\n' + older);
	assert.deepEqual(result.missing, ['address']);
	assert.equal(result.fields.address, undefined);
});

test('identifies missing fields', () => {
	assert.deepEqual(
		parsePartkey(
			block.replace('Voting key: def', '').replace('First round: 100', '')
		).missing.sort(),
		['votefst', 'votekey']
	);
});

test('imports online and offline keyreg links, preserving raw plus signs', () => {
	const query =
		'?type=keyreg&votefst=100&votelst=3000100&votekd=1733&selkey=abc+%2F%3D&votekey=def&sprfkey=ghi';
	assert.deepEqual(parsePartkey('algorand://net:algorand-testnet/' + address + query).fields, {
		...fields,
		network: 'testnet'
	});
	assert.deepEqual(parsePartkey('voi://' + address + '?type=keyreg').fields, {
		address,
		mode: 'offline',
		network: 'voi'
	});
	assert.ok(
		parsePartkey('algorand://' + address + '?type=keyreg&votekey=abc').missing.includes('selkey')
	);
	assert.equal(parsePartkey('voi://' + address + '?amount=10').count, 0);
});

test('reports unsupported and repeated key registration parameters', () => {
	const link = 'voi://' + address + '?type=keyreg';
	assert.deepEqual(parsePartkey(link + '&fee=1000&note=hello').unsupported, ['fee', 'note']);
	assert.deepEqual(parsePartkey(link + '&voteKey=abc').unsupported, ['voteKey']);
	assert.deepEqual(parsePartkey(link + '&votekey=abc&votekey=def').unsupported, ['votekey']);
	assert.deepEqual(parsePartkey(link).unsupported, []);
});
