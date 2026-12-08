---
type: readme
title: context-workshop
authority: descriptive
status: active
describes:
  - app/**
  - lib/**
  - docs/**
provenance:
  - written: charles-schiele/apply-workshop-foundation-plan
    at: 2026-12-07T15:48:00Z
    mode: revise
---

# context-workshop

## What it is, in a paragraph a stranger can follow

`context-workshop` is an unofficial, open-source three-hour hands-on workshop and slide-replacing Next.js companion console that teaches engineers how to pair Google Antigravity as an execution harness with Progressive Context Architecture (`Root` → `Core` → `Knowledge` → `Decisions` → `Specs` → `Plans`). Rather than separating lecture slide decks from lab exercises, the web application runs locally at `http://localhost:3000` as both the live classroom visual medium and the application students progressively assemble across three syllabus chapters: **Harness & Tooling Explorer**, **Spec Tree & Knowledge Canvas**, and **Plan Runner & Diff-Gate Studio**.

## Running it

Ensure Node.js (v20+), `npm`, Git, a standard IDE, a modern web browser, and Google Antigravity are installed locally. Install dependencies and start the Next.js development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to inspect the Workshop Companion starter shell and ghosted lab previews.

Before completing any lab step, run the standard verification checks:

```bash
npm run typecheck
npm run build
```

If the development server is stopped or rebuilding during an exercise, open `docs/publish/workshop-guide-PUB.html` directly from disk in any browser for self-contained offline lab walk-throughs and copyable Google Antigravity prompts.

## Where things are

- `AGENTS.md`: Prescriptive operational instructions, progressive-disclosure context reading order, verification commands, and safety boundaries for Google Antigravity.
- `app/`: Next.js App Router light-mode Workshop Companion shell (`app/layout.tsx`, `app/page.tsx`, `app/globals.css`) and view-scoped component seams under `app/components/` (`harness-explorer/`, `spec-tree-canvas/`, `plan-runner-studio/`).
- `lib/`: Strict TypeScript interfaces (`lib/types.ts`) and deterministic three-chapter curriculum datasets (`lib/curriculum.ts`, `lib/index.ts`).
- `docs/context/`: Foundational `Core` context documents (`BRIEF.md`, `GLOSSARY.md`, `CONVENTIONS.md`, `CONSTRAINTS.md`, `SCHEMA.md`, `ARCH.md`).
- `docs/design/active/`: Shared light-mode visual tokens and accessibility invariants (`workshop-companion-design-system-DESIGN.md`).
- `docs/knowledge/`: Prescriptive Open Knowledge Format curriculum data contract (`workshop-curriculum-KNOWLEDGE.md`).
- `docs/decisions/`: Immutable `historical` Architectural Decision Records (`0001-zero-backend-client-architecture-ADR.md`, `0002-syllabus-ordered-progressive-specs-ADR.md`).
- `docs/specs/`: Prescriptive feature specifications (`active/` and `archive/`).
- `docs/plans/`: Atomic, step-gated implementation plans (`active/` and `archive/`), pre-baked for Labs 1–2 and student-authored in Lab 3.
- `docs/publish/`: Self-contained offline HTML workshop and lab handouts (`workshop-guide-PUB.html`, `lab-01-PUB.html`, `lab-02-PUB.html`, `lab-03-PUB.html`).

## Open Questions

None.
