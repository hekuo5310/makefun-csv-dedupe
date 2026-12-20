// First Occurrence Wins — judged CSV dedupe program text.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry text is the Node program itself: header printed once,
// exact duplicate rows removed keeping the first occurrence in
// original order, rows compared as whole lines, one trailing empty
// line ignored, every output line ending in a newline.
const entry = [
  "import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';",
  "import { join } from 'node:path';",
  '// Dedupe CSV rows: header once, exact duplicates removed,',
  '// first occurrence kept in original order, whole-line compare.',
  "const name = readdirSync('/input').filter((f) => f.endsWith('.in')).sort()[0];",
  "const lines = readFileSync(join('/input', name), 'utf8').split('\\n');",
  "if (lines.length && lines[lines.length - 1] === '') lines.pop();",
  'const [header, ...rows] = lines;',
  'const seen = new Set();',
  'const kept = rows.filter((row) => !seen.has(row) && seen.add(row));',
  "mkdirSync('/output', { recursive: true });",
  "writeFileSync(join('/output', name.slice(0, -3) + '.out'),",
  "  [header, ...kept].join('\\n') + '\\n', 'utf8');",
].join('\n');

// Draft notes: a Set gives exact whole-line comparison with first
// occurrence kept, which is the whole specification in one pass.
// The header is separated before dedupe so it can never be dropped
// as a duplicate, and the trailing empty line is removed before
// splitting rows so it cannot become a phantom record.
// Gate cap for the judged program text: 1000 characters.
const cap = 1000;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
