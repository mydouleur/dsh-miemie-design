# dsh-miemie-design

**Miemie Design** for DeepSeek Harness: a slash-invocable design skill that carries
OpenDesign's library as local files — 169 skills, 152 design systems, 13 craft rulebooks.
No OpenDesign app, daemon, cloud, subscription or API key.

- One skill, `miemie-design`, marked `user-invocable: true` and
  `disable-model-invocation: true`: it appears as **`/miemie-design`** and never enters the
  model-facing catalog, so ordinary sessions pay nothing for it.
- When it loads, the model prints the **MIEMIE DESIGN** ASCII banner as plain text, then
  works.
- The library lives next to the skill and is read on demand, not registered:
  `assets/library/<id>/SKILL.md`, `assets/design-systems/<id>/…`, `assets/craft/`.

## Install

From this directory, in DSH: **Plugins → Add plugin** and pick the folder, or let an agent
run `plugin_manager` `install_bundle` with this absolute path.

```sh
dsh plugin --profile <profile> add github:mydouleur/dsh-miemie-design#<40-char-commit>
```

Requirements: DSH `>=0.2.2-rc.3 <0.3.0`. OpenDesign need not be installed.

## Use it

In any session, type `/miemie-design`, then ask for the artifact:

```
/miemie-design 用 Linear 的质感做一个开发者工具的落地页
```

The skill instructs the model to:

1. print the banner,
2. pick a skill from `assets/library/INDEX.md` and read it,
3. pick a design system from `assets/design-systems/INDEX.md`, read `USAGE.md`,
   `DESIGN.md` and `tokens.css`,
4. read the craft rulebooks that apply,
5. write the artifact to `output/<slug>/` with brand tokens in `:root`,
6. read it back and tell you how to open it.

Export (PNG/PDF/PPTX) is not part of this skill.

## How the skill root is mounted

There is no agent preset. The bundle patch targets the profile-level `skill-filesystem` row
and replaces its `config` wholesale (the loader never deep-merges), so it restates
`includeDefaultRoots: true` and appends this bundle's `skills/` directory to
`customSkillDirs`. The path is resolved from the profile's own `node_modules`, so the bundle
can live anywhere.

## Refresh the bundled library

```sh
node tools/sync-skills.mjs                   # 169 skills → assets/library, frontmatter normalized
node tools/sync-design-systems.mjs           # 152 systems → assets/design-systems + INDEX.md
node tools/prepare-assets.mjs                # 13 craft documents → assets/craft
```

All three read a locally installed OpenDesign (`%LOCALAPPDATA%\Programs\Open Design`, or a
path passed as the first argument). Nothing is downloaded.

## Layout

| Path | Role |
|---|---|
| `cordis.patch.yml` | bundle patch: skill root only, no preset, no MCP row |
| `skills/miemie-design/SKILL.md` | the slash-invocable skill: banner + workflow |
| `skills/miemie-design/assets/library/` | 169 skills (`INDEX.md` + `<id>/SKILL.md` + side files) |
| `skills/miemie-design/assets/design-systems/` | 152 systems (`INDEX.md` + per-system files) |
| `skills/miemie-design/assets/craft/` | 13 craft rulebooks |
| `tools/` | sync scripts (not shipped in the package) |
| `docs/DETAIL.md` | plugin detail-page copy |

## License

Bundle code: MIT (see `LICENSE`). Bundled OpenDesign skills, design systems and craft
documents: Apache-2.0 — see `THIRD-PARTY-NOTICES.md`.
