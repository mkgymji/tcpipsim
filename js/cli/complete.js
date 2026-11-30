// Doplňování tabulátorem (rozh. 75). Slova bere z registru příkazů (commands.js), takže doplní jen to,
// co terminál opravdu umí. Bez DOM, testuje se v Node.
//   Linux (bash) a Windows: jediná shoda → doplní slovo a mezeru; víc shod → doplní společný začátek,
//     druhý Tab hned potom vypíše možnosti (jako bash).
//   Cisco IOS: jediná shoda → doplní slovo; víc shod → nic (možnosti ukáže `?`). Předchozí slova smí být
//     zkratky (sh ip ro<Tab> → sh ip route), jak to IOS umí.
// Zástupná slova (<IP>, <URL>) se nedoplňují.
import { COMMANDS } from './commands.js';
import { isHost } from '../devices/types.js';

const PLATFORM = { PC: 'win', switch: 'ios', router: 'ios', server: 'linux' };

/** Kandidáti pro uzel: pole slov každého příkazu (bez zástupných). */
function usages(where, { level = Infinity, tasks = false, mode = 'user' } = {}) {
  return COMMANDS
    .filter((c) => c.where === where && c.from <= level && (tasks || !c.tasks) && (where !== 'router' || mode === 'priv' || !c.priv))
    .map((c) => c.usage.split(/\s+/).filter((w) => !w.startsWith('<')));
}

const commonPrefix = (list) => list.reduce((a, b) => {
  let i = 0;
  while (i < a.length && i < b.length && a[i].toLowerCase() === b[i].toLowerCase()) i += 1;
  return a.slice(0, i);
});

/**
 * @param line text v řádku (kurzor na konci)
 * @param ctx { where: 'PC'|'switch'|'router'|'server', level, tasks, mode, again: předchozí klávesa byl Tab beze změny }
 * @returns { line, list } — list = možnosti k vypsání (jen bash/Windows po druhém Tabu), jinak null
 */
export function complete(line, ctx) {
  const platform = PLATFORM[ctx.where];
  if (!platform) return { line, list: null };
  const fold = platform === 'linux' ? (s) => s : (s) => s.toLowerCase();
  const words = line.trim().split(/\s+/).filter(Boolean);
  const partial = /\s$/.test(line) || !line ? '' : words.pop() ?? '';
  const before = words;
  const same = (typed, full) => (platform === 'ios' ? fold(full).startsWith(fold(typed)) : fold(typed) === fold(full));
  const cands = [...new Set(usages(ctx.where, ctx)
    .filter((u) => u.length > before.length && before.every((w, i) => same(w, u[i])))
    .map((u) => u[before.length])
    .filter((w) => fold(w).startsWith(fold(partial))))];
  const head = line.slice(0, line.length - partial.length);
  if (cands.length === 1) return { line: `${head}${cands[0]} `, list: null };
  if (cands.length === 0 || platform === 'ios') return { line, list: null };
  const pre = commonPrefix(cands);
  if (pre.length > partial.length) return { line: head + pre, list: null };
  return { line, list: ctx.again ? cands.sort() : null };
}

/** Uzel → `where` v registru. */
export function whereOf(node) {
  if (node.type === 'server') return 'server';
  if (node.type === 'router') return 'router';
  if (node.type === 'switch') return 'switch';
  return isHost(node.type) ? 'PC' : null;   // hub nemá konzoli
}

/**
 * Klávesa Tab v řádku terminálu (společné pro úrovně a úlohy). Vrací null, když to Tab není
 * (Shift+Tab nechá přejít fokus dál), jinak { line, list }; `ui.term.tab` pamatuje poslední doplnění,
 * aby druhý Tab beze změny vypsal možnosti.
 */
export function tabKey(e, term, node, ctx = {}) {
  if (e.key !== 'Tab' || e.shiftKey || e.altKey || e.ctrlKey) return null;
  const where = whereOf(node);
  if (!where) return null;
  e.preventDefault();
  const value = e.target.value;
  const res = complete(value, { ...ctx, where, again: term.tab === value });
  term.tab = res.line;
  e.target.value = res.line;
  return res;
}
