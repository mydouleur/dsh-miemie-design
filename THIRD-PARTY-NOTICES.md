# Third-party notices

This bundle redistributes material from **Open Design** (the OpenDesign desktop
application, https://github.com/nexu-io/open-design), taken from the installed application's
`resources/open-design/` directory.

## Apache-2.0

- `skills/miemie-design/assets/library/*` — 169 skills copied from Open Design's `skills/`
  directory, which is documented as Apache-2.0 unless a skill carries its own `LICENSE`.
  Where a skill folder contains a `LICENSE` or `LICENSE.txt`, it has been copied unchanged.
- `skills/miemie-design/assets/design-systems/*` — 152 design-system packages from Open
  Design's `design-systems/`. Per package only these files are copied: `DESIGN.md`,
  `USAGE.md`, `tokens.css`, `tailwind-v4.css`, `design-tokens.json`, `manifest.json`.
  Open Design's display fixtures (`components.html`, `preview/`, `system/`,
  `components.manifest.json`) are **not** redistributed.
- `skills/miemie-design/assets/craft/*.md` — Open Design's `craft/` principles. Open Design
  adapted this content from the MIT-licensed
  [refero_skill](https://github.com/referodesign/refero_skill) project (© Refero Design).

## Modifications made here

- Skill `SKILL.md` frontmatter was normalized for the DeepSeek Harness skill contract:
  `name` is the directory name (lowercased, hyphenated; a leading `od-` is added when the
  name would start with a digit), `description` and `whenToUse` are kept, and the remaining
  Open Design keys (`triggers`, `od.*`, `license`, …) are folded into a `metadata` mapping
  under `od-`-prefixed keys. Bodies and side files are copied verbatim.
- Library and design-system indexes (`INDEX.md`) are generated here from each package's
  frontmatter, `manifest.json` and the summary lines at the top of its `DESIGN.md`.
- Design-system packages keep only the agent-readable files listed above and are otherwise
  unmodified. Craft documents are copied verbatim.
- The bundled skill (`skills/miemie-design/SKILL.md`) is original work for this bundle.

## Upstream attributions recorded by the packages themselves

Each skill's own frontmatter, README or `LICENSE` file records its upstream project; those
files are included unchanged. Examples:

- `frontend-design` — https://github.com/anthropics/skills
- `taste-skill` — https://github.com/Leonxlnx/taste-skill
- `web-clone` — https://github.com/Jane-xiaoer/claude-skill-web-clone
- `figma-create-design-system-rules` — https://github.com/figma/skills

Brand names in the design-system packages (Linear, Stripe, Apple, Nike, …) identify the
design style each package describes. Apache-2.0 covers the text and tokens; it does not grant
trademark rights.

## Not included in this bundle

Design templates, prompt templates, official plugins, Open Design's preview fixtures and the
OpenDesign runtime are not redistributed here.

The bundle's own code (`cordis.patch.yml`, `skills/miemie-design/SKILL.md`, `tools/`,
documentation) is MIT licensed, see `LICENSE`.
