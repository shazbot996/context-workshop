# Agents Guide for context-workshop

This guide defines the mandatory context reading order, verification checks, and operational guardrails for Google Antigravity and other coding agents working in `context-workshop`.

## Progressive-disclosure reading order

Before modifying source files or generating an implementation plan, load repository context in this exact order:

1. `AGENTS.md` for operational boundaries and verification commands.
2. `docs/context/*` (`Core`: `BRIEF.md`, `GLOSSARY.md`, `CONVENTIONS.md`, `CONSTRAINTS.md`, `SCHEMA.md`, `ARCH.md`) and `docs/design/active/workshop-companion-design-system-DESIGN.md` when modifying UI components.
3. `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` (`Knowledge`) for canonical three-module TypeScript schemas, deterministic datasets, and domain invariants.
4. `docs/decisions/*` (`Decisions`) for settled `historical` architectural trade-offs.
5. The target feature `Spec` (`docs/specs/active/*-SPEC.md`) and `Plan` (`docs/plans/active/*-PLAN.md`) for the current task.

Respect document `authority` tiers declared in YAML frontmatter:
- `prescriptive`: The document is the truth; change code to satisfy it rather than rewriting the rule to match code.
- `descriptive`: Running code is the truth; update descriptive documents when code structure intentionally changes.
- `historical`: Immutable point-in-time records; never edit in place.

## What to run before reporting

Before completing an implementation run or reporting task completion, run both commands from the repository root and fix any errors:

- `npm run typecheck` to verify strict TypeScript types compile without errors.
- `npm run build` to verify the Next.js application builds cleanly.

## What not to touch

- Never read, edit, or commit secrets, `.env` files, `.env.*` files, or local environment credentials.
- Never edit or rewrite repository history inside `.git/`.
- Never edit or delete `historical` records in `docs/decisions/` or released version sections in `CHANGELOG.md` (supersede decisions with a new higher-numbered ADR; record new work under `## Unreleased`).
- Never modify sibling view seam directories under `app/components/` that fall outside the `Files` scope of the active specification and plan.

## Open Questions

None.
