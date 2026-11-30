/**
 * Copy OpenDesign's skill library into this bundle, normalized to the DeepSeek
 * Harness skill contract.
 *
 * OD ships rich frontmatter (`triggers`, `od.*`). DSH's filesystem provider only
 * requires `name` + `description` and accepts `whenToUse`, `metadata`,
 * `disable-model-invocation`, `user-invocable`. Everything else is folded into
 * `metadata` so provenance survives without breaking the contract.
 *
 * The skill body and all side files (`references/`, `assets/`, fonts, …) are
 * copied verbatim, because OD skills reference them by relative path and read
 * them at run time.
 *
 * Run: node tools/sync-skills.mjs [path-to-OpenDesign-install]
 */
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const targetRoot = join(root, 'skills', 'miemie-design', 'assets', 'library')
const KEEP_OURS = new Set([])
const KEEP_KEYS = new Set(['name', 'description', 'whenToUse', 'metadata', 'disable-model-invocation', 'user-invocable'])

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
  .map((base) => join(base, 'resources', 'open-design', 'skills'))
  .find((dir) => existsSync(dir))

if (!source) {
  console.error('OpenDesign skills directory not found; pass the install path as argv[2] or set OD_EXE')
  process.exit(1)
}

/** Split a SKILL.md into frontmatter blocks and the body. */
function splitSkill(text) {
  if (!text.startsWith('---')) return null
  const end = text.indexOf('\n---', 3)
  if (end < 0) return null
  return { front: text.slice(3, end).replace(/^\r?\n/, ''), body: text.slice(end + 4).replace(/^\r?\n/, '') }
}

/** Top-level `key:` blocks, each remembering the lines that belong to it. */
function frontBlocks(front) {
  const blocks = []
  for (const line of front.split(/\r?\n/)) {
    if (line.trim() === '') continue
    if (/^[A-Za-z][\w-]*:/.test(line)) {
      const key = line.slice(0, line.indexOf(':')).trim()
      blocks.push({ key, lines: [line.slice(line.indexOf(':') + 1).trim()] })
    } else if (blocks.length > 0) {
      blocks[blocks.length - 1].lines.push(line)
    }
  }
  return blocks
}

function blockValue(block) {
  const first = block.lines[0]
  if (first && !/^[>|]/.test(first)) return first.replace(/^["']|["']$/g, '').trim()
  const rest = block.lines.slice(1)
    .map((line) => line.replace(/^\s{0,8}/, ''))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
  return rest
}

function yamlScalar(value) {
  if (value === '') return "''"
  if (/[:#\[\]{}&*!|>'"%@`]/.test(value) || /^[-?]/.test(value) || value !== value.trim()) {
    return JSON.stringify(value)
  }
  return value
}

/** A name DSH accepts and that stays close to the OD id. */
function skillName(id) {
  const slug = id.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')
  return /^[a-z]/.test(slug) ? slug : `od-${slug}`
}

const ids = readdirSync(source, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

let copied = 0
const skipped = []
const problems = []

for (const id of ids) {
  if (KEEP_OURS.has(id)) continue
  const dir = join(source, id)
  const skillFile = join(dir, 'SKILL.md')
  if (!existsSync(skillFile)) {
    skipped.push(`${id} (no SKILL.md)`)
    continue
  }
  const parsed = splitSkill(readFileSync(skillFile, 'utf8'))
  if (!parsed) {
    problems.push(`${id}: SKILL.md has no frontmatter`)
    continue
  }
  const blocks = new Map(frontBlocks(parsed.front).map((block) => [block.key, block]))
  const description = blockValue(blocks.get('description') ?? { lines: [''] })
  if (!description) {
    problems.push(`${id}: no description`)
    continue
  }
  const whenToUse = blocks.has('whenToUse')
    ? blockValue(blocks.get('whenToUse'))
    : blockValue(blocks.get('triggers') ?? { lines: [''] })

  const unknown = [...blocks.keys()].filter((key) => !KEEP_KEYS.has(key))
  const metadata = [
    `  od-id: ${yamlScalar(id)}`,
    `  od-source: open-design`,
    ...unknown.map((key) => {
      const value = blockValue(blocks.get(key))
      return value ? `  od-${key}: ${yamlScalar(value)}` : null
    }).filter(Boolean),
  ].join('\n')

  const name = skillName(id)
  const front = [
    '---',
    `name: ${yamlScalar(name)}`,
    `description: ${yamlScalar(description)}`,
    ...(whenToUse ? [`whenToUse: ${yamlScalar(whenToUse)}`] : []),
    'metadata:',
    metadata,
    '---',
    '',
  ].join('\n')

  const target = join(targetRoot, name)
  rmSync(target, { recursive: true, force: true })
  cpSync(dir, target, { recursive: true })
  writeFileSync(join(target, 'SKILL.md'), `${front}${parsed.body}`, 'utf8')
  copied += 1
}

// Drop skills removed upstream, but never our own workflow skill.
for (const entry of readdirSync(targetRoot, { withFileTypes: true })) {
  if (!entry.isDirectory() || KEEP_OURS.has(entry.name)) continue
  if (!ids.some((id) => skillName(id) === entry.name)) {
    rmSync(join(targetRoot, entry.name), { recursive: true, force: true })
  }
}

const bytes = readdirSync(targetRoot, { recursive: true })
  .map((name) => join(targetRoot, String(name)))
  .filter((path) => existsSync(path) && statSync(path).isFile())
  .reduce((sum, path) => sum + statSync(path).size, 0)

console.log(`skills: ${copied} synced from ${source}`)
console.log(`bundle: ${(bytes / 1024 / 1024).toFixed(2)} MB`)
if (skipped.length) console.log(`skipped: ${skipped.length} (${skipped.slice(0, 5).join('; ')})`)
if (problems.length) {
  console.error(`problems: ${problems.length}`)
  for (const problem of problems.slice(0, 10)) console.error(`  ${problem}`)
  process.exitCode = 1
}
