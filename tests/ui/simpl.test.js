// Rozh. 73: „Simulátor zjednodušuje“ jen v rozbalovacím čipu; terminál bez poznámek o věrnosti simulace.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { explainHtml, simplChip } from '../../js/ui/render.js';
import l1 from '../../scenarios/uroven1-zapouzdreni.js';
import l2 from '../../scenarios/uroven2-adresy.js';
import l3 from '../../scenarios/uroven3-smerovani.js';
import l4 from '../../scenarios/uroven4-transport.js';

const BAD = /Simulátor zjednodušuje|Simulátor:|simulátor|ve skutečnosti/;
// řetězce v kódu bez komentářů (řádky začínající // nebo *)
const codeLines = (f) => readFileSync(f, 'utf8').split('\n').filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l)).map((l) => l.replace(/\s\/\/ .*$/, ''));

test('terminál (js/cli/*) nemá poznámky o věrnosti simulace', () => {
  const dir = new URL('../../js/cli/', import.meta.url);
  for (const f of readdirSync(dir)) {
    codeLines(new URL(f, dir)).forEach((l, i) => assert.doesNotMatch(l, BAD, `${f}: ${l.trim()}`));
  }
});

test('texty kroků: „Simulátor zjednodušuje“ nikde, zjednodušení jen jako čip', () => {
  let chips = 0;
  for (const sc of [l1, l2, l3, l4]) {
    for (const s of sc.steps ?? []) {
      for (const k of ['text', 'note', 'hint', 'title']) assert.doesNotMatch(JSON.stringify(s[k] ?? ''), /Simulátor zjednodušuje/, `${sc.id ?? ''} krok ${s.num}`);
      if (s.simplifies) chips++;
    }
  }
  assert.ok(chips > 0 && chips <= 16, `čipů ${chips}`);
  const html = explainHtml({ step: { num: 1, title: 'T', text: 'x', simplifies: 'Pozor.' } }, 'osi', 3);
  assert.match(html, /<details class="simpl-chip"><summary[^>]*>≈ zjednodušeno<\/summary><p>Pozor\.<\/p><\/details>/);
  assert.doesNotMatch(html, /Simulátor zjednodušuje/);
  assert.equal(simplChip('<b>'), simplChip('<b>').replace('<p><b>', 'X'), 'text se escapuje');
});
