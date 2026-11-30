/**
 * Miemie Design — host half.
 *
 * The skill itself lives in this bundle (`skills/miemie-design`). Sessions only scan the
 * provider's own roots: the preset's skill directory plus the default project/user roots.
 * A bundle cannot patch a preset row without replacing that preset, so this plugin links the
 * skill into the user skill root (`<dsh home>/skills`) on load, which every session scans.
 *
 * The skill is `user-invocable` / `disable-model-invocation`, so it shows up as
 * `/miemie-design` and adds nothing to the model-facing catalog of ordinary sessions.
 */
import { existsSync, lstatSync, mkdirSync, readlinkSync, rmdirSync, symlinkSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const SKILL_NAME = 'miemie-design'
const bundleDir = fileURLToPath(new URL('.', import.meta.url))

function dshHome() {
  return process.env.DSH_HOME ?? join(homedir(), '.dsh')
}

function linkPath() {
  return join(dshHome(), 'skills', SKILL_NAME)
}

function skillDir() {
  return join(bundleDir, 'skills', SKILL_NAME)
}

/** Resolve a junction/symlink target without following it, or null when not a link. */
function linkTarget(path) {
  try {
    return lstatSync(path).isSymbolicLink() ? readlinkSync(path) : null
  } catch {
    return null
  }
}

export function apply(ctx) {
  const target = skillDir()
  const link = linkPath()

  if (!existsSync(join(target, 'SKILL.md'))) {
    ctx.logger?.warn?.(`[miemie-design] skill files missing at ${target}`)
    return
  }

  try {
    mkdirSync(join(dshHome(), 'skills'), { recursive: true })
    const existing = linkTarget(link)
    if (existing === null && existsSync(link)) {
      ctx.logger?.warn?.(`[miemie-design] ${link} exists and is not a link; leaving it alone`)
    } else if (existing === null) {
      symlinkSync(target, link, 'junction')
    } else if (existing !== target) {
      ctx.logger?.warn?.(`[miemie-design] ${link} points at ${existing}; not replacing it`)
    }
  } catch (error) {
    ctx.logger?.warn?.(`[miemie-design] could not link the skill: ${error.message}`)
  }

  // Remove only the link we own; the bundle's own files are never touched.
  ctx.effect(() => () => {
    try {
      if (linkTarget(link) === target) rmdirSync(link)
    } catch {
      /* the link is already gone */
    }
  })
}
