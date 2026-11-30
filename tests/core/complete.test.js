// Doplňování tabulátorem (rozh. 75): slova jen z registru příkazů, chování podle dialektu.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { complete, whereOf } from '../../js/cli/complete.js';

const pc = { where: 'PC', level: 4 };
const srv = { where: 'server', level: 4 };
const r1 = { where: 'router', level: 3 };

test('Windows: jediná shoda doplní slovo a mezeru, velikost písmen nevadí', () => {
  assert.equal(complete('ipc', pc).line, 'ipconfig ');
  assert.equal(complete('IPC', pc).line, 'ipconfig ');
  assert.equal(complete('ipconfig /a', pc).line, 'ipconfig /all ');
  assert.equal(complete('tr', pc).line, 'tracert ');
});

test('víc shod: společný začátek, druhý Tab vypíše možnosti', () => {
  assert.deepEqual(complete('ipconfig ', pc), { line: 'ipconfig /', list: null });
  assert.deepEqual(complete('ipconfig /', pc), { line: 'ipconfig /', list: null });
  assert.deepEqual(complete('ipconfig /', { ...pc, again: true }).list, ['/all', '/displaydns']);
  assert.deepEqual(complete('ip ', { ...srv, again: true }).list, ['a', 'n', 'r']);
});

test('zástupná slova a neznámé příkazy se nedoplňují', () => {
  assert.equal(complete('ping ', pc).line, 'ping ');
  assert.equal(complete('xyz', pc).line, 'xyz');
});

test('úroveň a úlohy: doplní jen to, co tam terminál umí', () => {
  assert.equal(complete('nsl', { where: 'PC', level: 3 }).line, 'nsl');
  assert.equal(complete('nsl', pc).line, 'nslookup ');
  assert.equal(complete('sy', srv).line, 'sy');
  assert.equal(complete('sudo sy', { ...srv, tasks: true }).line, 'sudo systemctl ');
});

test('Linux rozlišuje velikost písmen', () => {
  assert.equal(complete('IP', srv).line, 'IP');
});

test('IOS: zkratky předchozích slov, víc shod nic nedoplní, priv příkazy jen v R1#', () => {
  assert.equal(complete('sh', r1).line, 'show ');
  assert.equal(complete('sh ip ro', r1).line, 'sh ip route ');
  assert.deepEqual(complete('sh ip ', { ...r1, again: true }), { line: 'sh ip ', list: null });
  assert.equal(complete('cl', r1).line, 'cl');
  assert.equal(complete('cl', { ...r1, mode: 'priv' }).line, 'clear ');
  assert.equal(complete('sh mac address-table d', { where: 'switch', level: 2 }).line, 'sh mac address-table dynamic ');
});

test('uzel → místo v registru, hub bez konzole', () => {
  assert.equal(whereOf({ type: 'server' }), 'server');
  assert.equal(whereOf({ type: 'switch' }), 'switch');
  assert.equal(whereOf({ type: 'hub' }), null);
});
