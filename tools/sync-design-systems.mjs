/**
 * Copy OpenDesign's design systems into this bundle, trimmed to what a design
 * agent actually reads, and generate an index so the agent can pick cheaply.
 *
 * Kept per system: DESIGN.md (brand prose), USAGE.md (read order),
 * tokens.css / tailwind-v4.css (copyable tokens), design-tokens.json
 * (machine-readable tree), manifest.json (category + suggested craft).
 *
 * Dropped: components.html, preview/, system/ — those are OpenDesign's own
 * display pages; they are for humans and never read by the agent.
 *
 * Run: node tools/sync-design-systems.mjs [path-to-OpenDesign-install]
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const targetRoot = join(root, 'skills', 'miemie-design', 'assets', 'design-systems')
const KEEP = ['DESIGN.md', 'USAGE.md', 'tokens.css', 'tailwind-v4.css', 'design-tokens.json', 'manifest.json']

function candidateInstalls() {
  const roots = []
  if (process.argv[2]) roots.push(process.argv[2])
  if (process.env.OD_EXE) roots.push(dirname(process.env.OD_EXE))
  if (process.platform === 'win32' && process.env.LOCALAPPDATA) {
    roots.push(join(process.env.LOCALAPPDATA, 'Programs', 'Open Design'))
  } else if (process.platform === 'darwin') {
    roots.push('/Applications/Open Design.app/Contents')
  } else {
    roots.push('/opt/Open Design')
  }
  return roots
}

const source = candidateInstalls()
  .map((base) => join(base, 'resources', 'open-design', 'design-systems'))
  .find((dir) => existsSync(dir))

if (!source) {
  console.error('OpenDesign design-systems directory not found; pass the install path as argv[2] or set OD_EXE')
  process.exit(1)
}

/** The `> Category: …` and `> one-line summary` lines DESIGN.md opens with. */
function summaryOf(id) {
  try {
    const lines = readFileSync(join(source, id, 'DESIGN.md'), 'utf8').split(/\r?\n/)
    const quotes = lines.filter((line) => line.startsWith('> ')).map((line) => line.slice(2).trim())
    const category = quotes.find((line) => line.startsWith('Category:'))?.replace('Category:', '').trim() ?? ''
    const summary = quotes.find((line) => !line.startsWith('Category:')) ?? ''
    return { category, summary }
  } catch {
    return { category: '', summary: '' }
  }
}

const systems = readdirSync(source, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
  .map((entry) => entry.name)
  .sort()

mkdirSync(targetRoot, { recursive: true })
// Drop systems removed upstream.
for (const entry of readdirSync(targetRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue
  if (!systems.includes(entry.name)) rmSync(join(targetRoot, entry.name), { recursive: true, force: true })
}

const rows = []
const missing = []

for (const id of systems) {
  const src = join(source, id)
  const dest = join(targetRoot, id)
  rmSync(dest, { recursive: true, force: true })
  mkdirSync(dest, { recursive: true })

  for (const name of KEEP) {
    const from = join(src, name)
    if (existsSync(from)) cpSync(from, join(dest, name))
  }
  if (!existsSync(join(dest, 'DESIGN.md'))) missing.push(`${id} (no DESIGN.md)`)

  let manifest = {}
  try {
    manifest = JSON.parse(readFileSync(join(src, 'manifest.json'), 'utf8'))
  } catch { /* optional */ }
  const { category, summary } = summaryOf(id)
  const craft = Array.isArray(manifest?.craft?.suggested) ? manifest.craft.suggested.join(', ') : ''
  rows.push({
    id,
    name: manifest.name ?? id,
    category: manifest.category ?? category,
    craft,
    summary,
  })
}

rows.sort((a, b) => (a.category || '~').localeCompare(b.category || '~') || a.id.localeCompare(b.id))

const index = [
  '# Design systems',
  '',
  'Bundled brand packages from OpenDesign. Per system: `USAGE.md` (read order), `DESIGN.md`',
  '(visual intent, constraints, anti-patterns), `tokens.css` / `tailwind-v4.css`',
  '(copyable tokens), `design-tokens.json` (machine tree), `manifest.json` (metadata).',
  '',
  'Pick by intent, then read `USAGE.md` and `DESIGN.md` before writing any markup, and copy the',
  'tokens into `:root` instead of inventing values.',
  '',
  '| id | name | category | suggested craft | what it looks like |',
  '|---|---|---|---|---|',
  ...rows.map((row) => `| \`${row.id}\` | ${row.name} | ${row.category} | ${row.craft || '—'} | ${row.summary.replaceAll('|', '\\|')} |`),
  '',
].join('\n')

writeFileSync(join(targetRoot, 'INDEX.md'), index, 'utf8')

const files = readdirSync(targetRoot, { recursive: true })
  .map((name) => join(targetRoot, String(name)))
  .filter((path) => existsSync(path) && statSync(path).isFile())
const bytes = files.reduce((sum, path) => sum + statSync(path).size, 0)

console.log(`design systems: ${rows.length} synced from ${source}`)
console.log(`bundle: ${files.length} files, ${(bytes / 1024 / 1024).toFixed(2)} MB (INDEX.md included)`)
if (missing.length) {
  console.error(`problems: ${missing.length}`)
  for (const problem of missing.slice(0, 10)) console.error(`  ${problem}`)
  process.exitCode = 1
}
