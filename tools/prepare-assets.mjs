/**
 * Refresh the bundled craft rulebooks from the installed OpenDesign app.
 *
 * Skills and design systems are no longer copied into this bundle — they are read
 * from OpenDesign over MCP at runtime. Craft is the exception: OpenDesign injects it
 * into its own prompt but does not expose it as an MCP resource, so the mode carries
 * a verbatim copy. This script keeps that copy in sync.
 *
 * Run: node tools/prepare-assets.mjs [path-to-OpenDesign-install]
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const target = join(root, 'skills', 'miemie-design', 'assets', 'craft')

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
  .map((base) => join(base, 'resources', 'open-design', 'craft'))
  .find((dir) => existsSync(dir))

if (!source) {
  console.error('craft directory not found in any OpenDesign install; pass its path as argv[2] or set OD_EXE')
  process.exit(1)
}

mkdirSync(target, { recursive: true })
for (const name of readdirSync(target)) {
  if (name.endsWith('.md')) rmSync(join(target, name))
}
let copied = 0
for (const name of readdirSync(source)) {
  if (!name.endsWith('.md')) continue
  cpSync(join(source, name), join(target, name))
  copied += 1
}
console.log(`craft: ${copied} documents refreshed from ${source}`)
