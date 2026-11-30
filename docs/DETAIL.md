# Miemie Design

A slash-invocable design skill for the Harness, carrying OpenDesign's library: 169 skills,
152 design systems and 13 craft rulebooks. No OpenDesign app, daemon or cloud is involved.

## What it adds

- **One command: `/miemie-design`.** The skill is `user-invocable: true` with
  `disable-model-invocation: true`, so it appears in the slash menu, never auto-fires, and
  adds nothing to the model-facing catalog of ordinary sessions.
- **The banner.** On load the model prints the **MIEMIE DESIGN** wordmark as plain ASCII
  art — text, not an image, not a code fence.
- **The library, as files.** `assets/library/` (169 skills with their side files),
  `assets/design-systems/` (152 brand packages: `DESIGN.md`, `USAGE.md`, `tokens.css`,
  `tailwind-v4.css`, `design-tokens.json`, `manifest.json`) and `assets/craft/` (13
  brand-agnostic rulebooks). Each library has an `INDEX.md`, so the model can pick by
  reading one page instead of all of them.

## What it deliberately does not do

- No agent preset: nothing changes until you ask for it, and ordinary sessions are
  unaffected.
- No MCP row, no daemon, no named pipe, no network call, no model provider.
- No export. PNG/PDF/PPTX are out of scope; the agent says so rather than promising files.
- Design templates (115 shapes) and OpenDesign's own preview pages are not bundled.

## Use it

1. In any session, type `/miemie-design`.
2. Ask for the artifact, with the brand if it matters: "a Linear-style landing page for a
   developer tool", "a Stripe-flavoured pricing page".
3. The model prints the banner, reads the matching skill and brand tokens, applies craft,
   writes `output/<slug>/index.html` plus siblings, and tells you how to open it.

## Verify

- The slash menu lists `miemie-design`.
- Invoking it prints the ASCII wordmark before anything else.
- A brand-styled request produces a `:root` block carrying that brand's real values, e.g.
  Linear's `#08090a`, `#5e6ad2` and weight 510.
- A multi-page artifact stays internally consistent (same tokens, same type scale).
