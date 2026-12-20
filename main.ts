// First Occurrence Wins — entry for u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: kept the judged program under the 1000-character gate
// with the header/trailing-line rules spelled out in its comments.
// One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = "import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';\nimport { join } from 'node:path';\n// Dedupe CSV rows: header once, exact duplicate data rows removed,\n// first occurrence kept in original order, rows compared as whole lines.\nconst name = readdirSync('/input').filter((f) => f.endsWith('.in')).sort()[0];\nconst lines = readFileSync(join('/input', name), 'utf8').split('\\n');\nif (lines.length && lines[lines.length - 1] === '') lines.pop(); // trailing empty line\nconst [header, ...rows] = lines;\nconst seen = new Set();\nconst kept = rows.filter((row) => !seen.has(row) && seen.add(row));\nmkdirSync('/output', { recursive: true });\nwriteFileSync(join('/output', name.slice(0, -3) + '.out'),\n  [header, ...kept].join('\\n') + '\\n', 'utf8');\n";
// Gate cap for the judged program text is 1000 characters.
const cap = 1000;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
