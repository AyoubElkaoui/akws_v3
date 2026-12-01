// Controle op dubbele tekst tussen plaatspagina's (5-woord-shingles).
// Gebruik: node --experimental-strip-types --no-warnings scripts/overlap.mts [filter, bv. deel-3]
// Vergelijkt (a) alle steden (lib/steden.ts + lib/steden-extra/deel-*.ts) en (b) alle software-alinea's per plaats.
import { readdirSync, readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

const filter = process.argv[2];
const root = process.cwd();
type Item = { key: string; bron: string; text: string };
const steden: Item[] = [];
const software: Item[] = [];

const flat = (o: unknown): string =>
  typeof o === 'string' ? o + ' ' : Array.isArray(o) ? o.map(flat).join('') : o && typeof o === 'object' ? Object.entries(o).filter(([k]) => !['slug', 'caseSlug', 'buurt'].includes(k)).map(([, v]) => flat(v)).join('') : '';

// steden.ts importeert de extra plaatsen via een map-import; die laden we hieronder los. Kopie zonder die import:
const tmp = join(mkdtempSync(join(tmpdir(), 'akws-')), 'steden.ts');
writeFileSync(tmp, readFileSync(join(root, 'lib/steden.ts'), 'utf8').replace(/^import \{ STEDEN_EXTRA \}.*$/m, 'const STEDEN_EXTRA: any[] = [];'));
const basis = await import(pathToFileURL(tmp).href);
for (const s of basis.STEDEN) steden.push({ key: s.slug, bron: 'steden.ts', text: flat(s) });

// Software-alinea's uit dienst-steden.ts (zonder te importeren: dat bestand gebruikt het @-alias).
const ds = readFileSync(join(root, 'lib/dienst-steden.ts'), 'utf8');
const blok = ds.slice(ds.indexOf('MAATWERK_SOFTWARE'), ds.indexOf('LOKALE_SEO'));
for (const m of blok.matchAll(/^\s{4}'?([a-z-]+)'?:\s*\n?\s*'((?:[^'\\]|\\.)+)'/gm)) software.push({ key: m[1], bron: 'dienst-steden.ts', text: m[2] });

const dir = join(root, 'lib/steden-extra');
for (const f of readdirSync(dir).filter((x) => /^deel-\d+\.ts$/.test(x))) {
  const m = await import(pathToFileURL(join(dir, f)).href);
  for (const [naam, v] of Object.entries(m)) {
    if (naam.startsWith('STEDEN')) for (const s of v as any[]) steden.push({ key: s.slug, bron: f, text: flat(s) });
    if (naam.startsWith('SOFTWARE')) for (const [k, t] of Object.entries(v as Record<string, string>)) software.push({ key: k, bron: f, text: t });
  }
}

const sh = (t: string) => {
  const w = t.toLowerCase().replace(/[^a-z0-9à-ÿ ]+/g, ' ').split(/\s+/).filter(Boolean);
  const s = new Set<string>();
  for (let i = 0; i + 5 <= w.length; i++) s.add(w.slice(i, i + 5).join(' '));
  return s;
};

let worst = 0;
const dubbel = new Set<string>();
for (const [groep, items] of [['stad', steden], ['software', software]] as const) {
  const seen = new Set<string>();
  for (const i of items) { if (seen.has(i.key)) dubbel.add(`${groep}:${i.key}`); seen.add(i.key); }
  const S = items.map((i) => sh(i.text));
  items.forEach((a, i) => {
    if (filter && !a.bron.includes(filter)) return;
    let max = 0, met = '';
    items.forEach((b, j) => {
      if (i === j) return;
      let n = 0;
      for (const x of S[i]) if (S[j].has(x)) n++;
      const p = S[i].size ? n / S[i].size : 0;
      if (p > max) { max = p; met = b.key; }
    });
    worst = Math.max(worst, max);
    console.log(`${(max * 100).toFixed(0).padStart(3)}%  ${groep.padEnd(9)} ${a.key.padEnd(24)} (meest gelijk aan ${met})`);
  });
}
if (dubbel.size) console.log(`\nDUBBELE SLUGS: ${[...dubbel].join(', ')}`);
console.log(`\nHoogste overlap: ${(worst * 100).toFixed(0)}% (doel: onder 35%)`);
