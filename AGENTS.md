# Agents Guide for context-workshop

This guide establishes verification checks and operational boundaries for AI coding assistants working in context-workshop.

## What to run before reporting

If you are not running inside cr2, read `.agents/skills/cr2-conformance/SKILL.md` before you write any file in this repository, and run `node .agents/skills/cr2-conformance/scripts/check.mjs` before you report.

Before completing an implementation run or submitting changes, run:

- `npm run typecheck` to verify TypeScript types compile without errors.
- `npm run build` to verify the Next.js application builds cleanly.

## What not to touch

- Never edit secrets, `.env` files, or local environment configurations.
- Never edit git checkpoint history in `.git/`.
- Never modify CR2 runtime state inside `.cr2/`.

## Open Questions

None.
