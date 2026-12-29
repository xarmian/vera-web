import assert from 'node:assert/strict';
import test from 'node:test';
import { switchDraft } from './drafts.ts';
import { defaults, type Form } from './uri.ts';

test('online keys keep their account while an empty payment follows the current address and network', () => {
	const online: Form = {
		...defaults,
		type: 'keyreg',
		address: 'A',
		votekey: 'vote',
		selkey: 'selection',
		sprfkey: 'proof',
		votefst: '100',
		votelst: '3000100',
		votekd: '1733'
	};
	const payment = { ...defaults, address: online.address };
	const { drafts, form } = switchDraft({ payment }, online, 'address');
	form.address = 'B';
	form.network = 'testnet';

	assert.deepEqual(switchDraft(drafts, form, 'keyreg').form, online);
	assert.deepEqual(switchDraft(drafts, form, 'payment').form, {
		...defaults,
		address: 'B',
		network: 'testnet'
	});
});

test('an imported offline registration keeps its account and network', () => {
	const offline: Form = {
		...defaults,
		type: 'keyreg',
		mode: 'offline',
		network: 'testnet',
		address: 'A',
		imported: true
	};
	const payment: Form = { ...defaults, address: 'B', amount: '5' };
	const { drafts, form } = switchDraft({ payment }, offline, 'payment');
	assert.deepEqual(form, { ...payment, mode: 'offline' });
	assert.deepEqual(switchDraft(drafts, form, 'keyreg').form, offline);
});
