import assert from 'node:assert/strict';
import test from 'node:test';
import { sha512_256 } from './sha512_256.ts';
import { buildUri, defaults, fromFragment, setField, toFragment, type Form } from './uri.ts';

const address = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY5HFKQ';
const payment = { ...defaults, address };
const base = 'voi://' + address;
const key = btoa('\xfb\xff'.repeat(16));
const online: Form = {
	...payment,
	type: 'keyreg',
	votekey: key,
	selkey: key,
	sprfkey: btoa('a'.repeat(64)),
	votefst: '100',
	votelst: '3000100',
	votekd: '1733'
};

test('SHA-512/256 standard vectors', () => {
	function digest(text: string) {
		return Array.from(sha512_256(new TextEncoder().encode(text)), (byte) =>
			byte.toString(16).padStart(2, '0')
		).join('');
	}
	assert.equal(digest(''), 'c672b8d1ef56ed28ab87c3622c5114069bdd3ad7b8f9737498d0c01ecef0967a');
	assert.equal(digest('abc'), '53048e2681941ef99b2e29b76b4c7dabe4c2d0c634fc6d46e0e2f13107e7af23');
});

test('address codes use the chosen network and omit payment fields', () => {
	const form: Form = { ...payment, type: 'address', amount: '5', note: 'hello' };
	assert.equal(buildUri(form).uri, base);
	assert.equal(buildUri({ ...form, network: 'algorand' }).uri, 'algorand://' + address);
	assert.equal(
		buildUri({ ...form, network: 'testnet' }).uri,
		'algorand://net:algorand-testnet/' + address
	);
});

test('invalid alphabet, length, padding or checksum prevents a code', () => {
	for (const value of [
		'',
		address.slice(1),
		'1' + address.slice(1),
		address.slice(0, -1) + 'R',
		'B' + address.slice(1)
	]) {
		const result = buildUri({ ...payment, address: value });
		assert.ok(result.errors.address);
		assert.equal(result.uri, '');
	}
});

test('native payments convert whole tokens exactly and enforce the base unit limit', () => {
	assert.equal(buildUri(payment).uri, base);
	assert.equal(buildUri({ ...payment, amount: '0.000001' }).uri, base + '?amount=1');
	assert.equal(
		buildUri({ ...payment, network: 'algorand', amount: '25.5' }).uri,
		'algorand://' + address + '?amount=25500000'
	);
	assert.equal(
		buildUri({ ...payment, amount: '10000000000' }).uri,
		base + '?amount=10000000000000000'
	);
	for (const amount of ['1.0000001', '10000000000.000001', '2e6', '-1']) {
		assert.ok(buildUri({ ...payment, amount }).errors.amount);
	}
});

test('asset payments require an ID and use the specified precision only for amounts', () => {
	const asset: Form = { ...payment, token: 'other', asset: '42' };
	assert.equal(buildUri(asset).uri, base + '?asset=42');
	assert.ok(buildUri({ ...asset, asset: 'xyz' }).errors.asset);
	for (const id of ['0', '00', '9007199254740992', '18446744073709551616'])
		assert.ok(buildUri({ ...asset, asset: id }).errors.asset);
	for (const field of ['votefst', 'votelst', 'votekd'] as const)
		assert.ok(buildUri({ ...online, [field]: '9007199254740992' }).errors[field]);
	assert.ok(buildUri({ ...asset, amount: '1' }).errors.decimals);
	assert.ok(buildUri({ ...asset, amount: '1', decimals: '20' }).errors.decimals);
	assert.ok(buildUri({ ...asset, amount: '1.2', decimals: '0' }).errors.amount);
	assert.equal(
		buildUri({ ...asset, amount: '0.0000000000000000001', decimals: '19' }).uri,
		base + '?amount=1&asset=42'
	);
	assert.equal(
		buildUri({ ...asset, amount: '90071992547409.93', decimals: '2' }).uri,
		base + '?amount=9007199254740993&asset=42'
	);
});

test('another asset ID asks for its decimals again', () => {
	const form: Form = { ...payment, token: 'other', asset: '42', decimals: '6', amount: '1' };
	assert.equal(buildUri(form).uri, base + '?amount=1000000&asset=42');
	setField(form, 'asset', '43');
	assert.equal(buildUri(form).uri, '');
	assert.ok(buildUri(form).errors.decimals);
	setField(form, 'decimals', '2');
	assert.equal(buildUri(form).uri, base + '?amount=100&asset=43');
});

test('payment text is escaped and locked notes use xnote', () => {
	const form = { ...payment, label: 'Tea & cake', note: 'a+b #1' };
	assert.equal(buildUri(form).uri, base + '?label=Tea%20%26%20cake&note=a%2Bb%20%231');
	assert.equal(
		buildUri({ ...form, locked: true }).uri,
		base + '?label=Tea%20%26%20cake&xnote=a%2Bb%20%231'
	);
	for (const field of ['label', 'note'] as const) {
		assert.equal(
			buildUri({ ...payment, [field]: '10%' }).errors[field],
			"Voi Wallet can't read a % here yet."
		);
		assert.ok(
			buildUri({ ...payment, [field]: 'a'.repeat(field === 'label' ? 101 : 1001) }).errors[field]
		);
	}
});

test('a percent-encoded note that exceeds QR capacity prevents a code', () => {
	const result = buildUri({ ...payment, note: '☀'.repeat(300) });
	assert.ok(result.errors.note);
	assert.equal(result.uri, '');
});

test('offline registration excludes online data', () => {
	assert.equal(buildUri({ ...online, mode: 'offline' }).uri, base + '?type=keyreg');
});

test('online registration normalizes standard and URL-safe keys without padding', () => {
	const urlKey = key.replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
	assert.equal(
		buildUri({ ...online, selkey: urlKey }).uri,
		base +
			'?type=keyreg&votekey=' +
			urlKey +
			'&selkey=' +
			urlKey +
			'&sprfkey=' +
			online.sprfkey.slice(0, -2) +
			'&votefst=100&votelst=3000100&votekd=1733'
	);
});

test('online registration requires complete keys of the right length and ordered integer rounds', () => {
	const { uri, errors } = buildUri({
		...online,
		votekey: '',
		selkey: btoa('short'),
		sprfkey: key,
		votelst: '100',
		votekd: '2.1'
	});
	assert.equal(uri, '');
	assert.ok(errors.votekey && errors.selkey && errors.sprfkey && errors.votelst && errors.votekd);
	assert.ok(buildUri({ ...online, votefst: '-1' }).errors.votefst);
});

test('page fragments restore relevant inputs and leave out hidden fields', () => {
	const form: Form = {
		...payment,
		network: 'testnet',
		label: 'Coffee + tea',
		note: 'Morning ☀',
		locked: true
	};
	assert.deepEqual(fromFragment(toFragment(form)), form);
	assert.deepEqual(fromFragment(toFragment(online)), online);
	assert.equal(toFragment({ ...online, mode: 'offline' }).includes('votekey'), false);
});

test('hostile or invalid fragments cannot supply a network, address, or extra properties', () => {
	const fragment = toFragment(payment);
	for (const hash of [
		fragment + '&network=javascript%3A',
		fragment + '&__proto__=x',
		fragment + '&amount=-1',
		'#address=bad',
		fragment + '&note=%25',
		fragment + '&type=keyreg'
	]) {
		assert.equal(fromFragment(hash), null);
	}
});
