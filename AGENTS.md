# Project guidance

These instructions apply to all work in this repository. Follow higher-priority system and developer instructions if they conflict.

## Always-on behavior

- Before implementation, state assumptions and surface material ambiguity, alternatives, and simpler approaches. Ask when the ambiguity could change the result; use judgment for trivial tasks.
- For multi-step work, give a brief plan with a check for each step, then continue until the success criteria are met.
- Keep changes tied directly to the request. Match local style, avoid unrelated cleanup, and remove only code made unused by your own changes.
- Never cut validation at trust boundaries, necessary error handling, security, accessibility, hardware calibration, or anything the user asked for.
- End every reply with one or two lines saying what you skipped or did not check and any material risk. If there is no known risk, say so.

## Coding tasks

Before changing code, read and follow [the Ponytail lazy senior dev skill](.agents/skills/ponytail-lazy-senior-dev/SKILL.md). This is required for every coding task in this repository.

For tasks that change how the product looks or feels, read and follow [UI UX Pro Max](.agents/skills/ui-ux-pro-max/SKILL.md) as well. Load its search data and references only when relevant.

