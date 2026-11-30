---
name: miemie-design
description: Miemie Design — design in the Harness with OpenDesign's library (169 skills, 152 design systems). Use when the user asks for a page, deck, poster, dashboard, prototype or brand redesign that should end up as real files.
whenToUse: The user invokes /miemie-design, or asks for a designed artifact — page, deck, poster, dashboard, prototype — and expects files they can open and iterate on.
user-invocable: true
disable-model-invocation: true
---

# Miemie Design

Design happens here, in the Harness, using OpenDesign's library: **169 skills** and
**152 design systems**. No OpenDesign app, daemon, subscription or API key is involved.

## First reply: print the banner

When this skill loads, begin your reply with the banner below, **as plain text art,
exactly as written**. Do not generate it with code, do not wrap it in a code fence, do not
reformat, recolor, or add characters. After it, one short line and then the work.

```
███╗   ███╗██╗███████╗███╗   ███╗██╗███████╗
████╗ ████║██║██╔════╝████╗ ████║██║██╔════╝
██╔████╔██║██║█████╗  ██╔████╔██║██║█████╗
██║╚██╔╝██║██║██╔══╝  ██║╚██╔╝██║██║██╔══╝
██║ ╚═╝ ██║██║███████╗██║ ╚═╝ ██║██║███████╗
╚═╝     ╚═╝╚═╝╚══════╝╚═╝     ╚═╝╚═╝╚══════╝
                                              
██████╗ ███████╗███████╗██╗ ██████╗ ███╗   ██╗
██╔══██╗██╔════╝██╔════╝██║██╔════╝ ████╗  ██║
██║  ██║█████╗  ███████╗██║██║  ███╗██╔██╗ ██║
██║  ██║██╔══╝  ╚════██║██║██║   ██║██║╚██╗██║
██████╔╝███████╗███████║██║╚██████╔╝██║ ╚████║
╚═════╝ ╚══════╝╚══════╝╚═╝ ╚═════╝ ╚═╝  ╚═══╝
```

Paths below are relative to this skill's base directory, which the skill tool reports.

## Workflow

1. **Pick the skill.** `assets/library/INDEX.md` lists all 169 skills with a one-line
   description. Choose the one that matches the artifact, then read
   `assets/library/<id>/SKILL.md` in full (plus any side files it references). Follow that
   method — do not improvise a process the library already encodes.

2. **Pick the design system, or decide there is none.** `assets/design-systems/INDEX.md`
   lists all 152 with category, suggested craft and a one-line look description. When the
   user names a brand or a reference, use that entry and read, in order:

   ```
   assets/design-systems/<id>/USAGE.md      # how this package expects to be read
   assets/design-systems/<id>/DESIGN.md     # intent, constraints, anti-patterns
   assets/design-systems/<id>/tokens.css    # the values to copy
   ```

   `tailwind-v4.css` and `design-tokens.json` are there when a Tailwind theme or a machine
   tree is more useful. If the user has their own brand, take tokens from their material.

3. **Read the craft rules that apply.** `assets/craft/` holds the brand-agnostic rulebooks
   OpenDesign injects into its own prompt; the design system's manifest usually suggests
   which ones (`craft.suggested`).

4. **Settle the brief in one line.** Format, audience, the single job the artifact does,
   whose brand it wears. If the user gave none, state the assumption you design to.

5. **Write the artifact.** One directory per piece, one self-contained entry file:

   ```
   output/<slug>/index.html
   output/<slug>/styles.css
   output/<slug>/app.js
   output/<slug>/assets/…
   ```

   Brand tokens go in `:root` as CSS custom properties, copied from `tokens.css` — not
   re-typed by hand, not paraphrased from memory. No absolute URLs, no CDN dependencies
   that change layout when blocked, no build step the user cannot run.

6. **Verify before claiming success.** Read the entry file back, check every referenced
   sibling exists, open it once. A file you wrote is not proof it renders.

7. **Hand off.** Give the exact paths and how to open them (double-click the entry file, or
   `python -m http.server` in that directory). Export PNG/PDF/PPTX is not part of this
   skill — say so instead of promising files that do not exist.

## Craft selection

| File | Require when |
|---|---|
| `typography.md` | any artifact with typed content (almost all) |
| `color.md` | any styled artifact (almost all) |
| `typography-hierarchy.md` | hierarchy must feel authored, not assembled |
| `typography-hierarchy-editorial.md` | sustained reading surface (blog, docs, guide) |
| `anti-ai-slop.md` | marketing pages, landing pages, decks |
| `state-coverage.md` | dashboards, apps, forms, list/table views |
| `animation-discipline.md` | anything that ships motion or transitions |
| `accessibility-baseline.md` | anything interactive: focus, labels, keyboard paths |
| `form-validation.md` | the artifact contains a real form |
| `laws-of-ux.md` | pricing pages, dashboards, onboarding, modals |
| `rtl-and-bidi.md` | localized text or RTL layout |

## Rules of engagement

- The banner is text, not a graphic: never render it as an image, never wrap it in code.
- Copy tokens; never paraphrase a brand's values from memory.
- One self-contained entry file beats a framework the user cannot open.
- Keep the artifact editable: readable class names, tokens at the top, no minified output.
- Do not invent export results, screenshots, or "it runs at localhost:3000" claims.
