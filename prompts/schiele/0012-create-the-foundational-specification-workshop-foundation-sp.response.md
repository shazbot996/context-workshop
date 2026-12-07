---
run: schiele/0012
at: 2026-12-07T14:01:46.803Z
mode: create
agent: create
model: agy:gemini-4-carbon
target: docs/specs/active/workshop-foundation-SPEC.md
template: create
prompt-sha: 96f04fae067b
template-sha: e4ed5d31de6e
commit: a14fa1d
attachments: []
read:
  - AGENTS.md
  - prompts/builtin/examples/spec.md
  - package.json
  - README.md
  - CHANGELOG.md
  - app/page.tsx
  - app/layout.tsx
  - app/globals.css
  - docs/context/GLOSSARY.md
  - docs/context/CONVENTIONS.md
  - docs/context/CONSTRAINTS.md
  - docs/context/ARCH.md
  - tsconfig.json
  - .agents/skills/cr2-conformance/SKILL.md
  - .cr2/config.json
  - .cr2/transcript.json
  - next.config.ts
  - .agents/skills/cr2-conformance/references/spec.md
  - .agents/skills/cr2-conformance/references/knowledge.md
  - .agents/skills/cr2-conformance/scripts/check.mjs
  - .cr2/session.json
  - .agents/skills/cr2-conformance/references/plan.md
  - .agents/skills/cr2-conformance/references/constraints.md
  - .agents/skills/cr2-conformance/references/conventions.md
  - .agents/skills/cr2-conformance/references/decision.md
  - .agents/skills/cr2-conformance/references/schema.md
  - .agents/skills/cr2-conformance/references/arch.md
outcome: success
usage:
  input: 287234
  output: 49433
  peak: 79458
  window: 2000000
cost: 0
---

---
type: spec
title: Workshop foundation
authority: prescriptive
status: active
describes:
  - app/**
provenance:
  - run: schiele/0011
    at: 2026-12-07T14:01:46.803Z
    mode: create
---

# Workshop foundation

`context-workshop` is a portable three-hour hands-on workshop repository teaching engineers how to pair Google Antigravity with progressive-disclosure specifications and plan-driven execution by progressively building the exact Next.js Workshop Companion & Progressive Context Explorer application that the instructor presents on screen. This foundational specification establishes the tool-agnostic repository guardrails, YAML frontmatter conventions, pre-built `Root`, `Core`, `Knowledge`, and `Decisions` context hierarchy, and clean starter Next.js application shell and typed seams upon which the three syllabus-ordered student labs build.

## Numbered rules

### Tool-agnostic portability and frontmatter

**WF-1. Zero CR2 and conformance-skill dependency for students.** Every student workflow in `context-workshop`—cloning the repository, inspecting context documents in an IDE, generating or executing implementation plans, and verifying builds—runs using only a standard IDE, Git, Node.js (`npm`), a local web browser, and Google Antigravity, without requiring CR2 or `.agents/skills/cr2-conformance` (`SKILL.md` or `check.mjs`).

Requiring an authoring sidecar or custom validation scripts introduces setup friction and environment-specific failures that detract from a three-hour hands-on class focused on progressive-disclosure specifications and plan-driven execution.

**WF-2. Tool-agnostic Progressive Context Architecture terminology.** Application source files and documentation across `app/` (including `app/page.tsx` and `app/layout.tsx`), `README.md`, `AGENTS.md`, `docs/context/*`, `docs/knowledge/*`, `docs/decisions/*`, and `docs/publish/*` use tool-agnostic **Progressive Context Architecture** terminology and never require, feature, or mention CR2, `.cr2/`, or `cr2-conformance` (`SKILL.md` or `check.mjs`).

Students inspect the repository directly in their IDE and browser; references to unshipped authoring tools or conformance scripts create confusion during labs and weaken the repository's value as a portable customer-engineering template.

**WF-3. Curated YAML frontmatter across managed documents.** Every Markdown document in `README.md`, `CHANGELOG.md`, and `docs/**` starts with curated YAML frontmatter declaring `type`, `title`, `authority`, and `status`—plus `describes` on specifications and descriptive documents covering repository paths and `parent` on implementation plans—while `AGENTS.md` remains plain Markdown without YAML frontmatter.

Retaining clean frontmatter keeps documents valid in the authoring environment, gives humans and Google Antigravity explicit authority and parent-to-child lineage metadata in the IDE with zero custom skills, and provides a concrete artifact for a brief classroom preview of future automated specification gating ("Expert Spec Automation").

### Root, Core, Knowledge, and Decisions foundation

**WF-4. Complete Root and Core progressive-disclosure foundation.** `README.md` (`authority: descriptive`), `CHANGELOG.md` (`authority: historical`), `AGENTS.md` (prescriptive plain Markdown), and the six `Core` documents in `docs/context/`—`BRIEF.md`, `GLOSSARY.md`, `CONVENTIONS.md`, and `CONSTRAINTS.md` (`authority: prescriptive`), alongside `SCHEMA.md` and `ARCH.md` (`authority: descriptive`)—define the workshop's pedagogical purpose and non-goals, canonical Progressive Context Architecture terminology, Google Cloud-inspired Tailwind CSS v4 UI tokens (`#1a73e8` primary, `#202124` primary text, `#5f6368` secondary text, `#f8f9fa` canvas, `#ffffff` surface, `#dadce0` border, `#e8f0fe` active tint), strict TypeScript conventions (`strict: true`, no `any`, `@/*` root aliases), zero-backend client-side constraints, shared TypeScript interfaces, component seams, and progressive-disclosure lineage rules requiring downstream `Specs` to cite `Core` and `Knowledge` rather than repeating shared tokens, schemas, or guardrails.

Concentrating project-wide design standards, safety boundaries, and data shapes in `Root` and `Core` demonstrates why strong foundational context lets downstream feature specifications stay thin, readable, and consistent across agent runs.

**WF-5. Student-oriented AGENTS.md reading order and standard verification.** `AGENTS.md` instructs Google Antigravity to load project context in progressive-disclosure order (`AGENTS.md` → `docs/context/*` (`Core`) → `docs/knowledge/*` (`Knowledge`) → `docs/decisions/*` (`Decisions`) → target `Spec` and `Plan`), defines `npm run typecheck` and `npm run build` as the sole pre-completion verification commands, and forbids modifying `.env` files, `.git/` history, or `historical` records.

Giving Antigravity an explicit context reading path and standard Node/Next.js verification checks ensures reproducible agent behavior across every student's IDE without relying on custom scripts or hidden runtime state.

**WF-6. Prescriptive workshop curriculum knowledge contract.** `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` defines the canonical workshop dataset in Open Knowledge Format (`type: knowledge`, `format: open-knowledge-format/1.0`, `authority: prescriptive`, `source: manual`, `status: active`), specifying typed schemas and domain invariants for the workshop syllabus modules, context-pyramid tier definitions (`Root`, `Core`, `Knowledge`, `Decisions`, `Specs`, `Plans`), authority definitions (`prescriptive`, `descriptive`, `historical`), bloated-prompt versus thin-spec examples, and readiness scorecard criteria rendered by the Next.js views.

Separating structured curriculum content and entity invariants into a single prescriptive `Knowledge` contract prevents feature specifications from bloating with inline copy tables and ensures all three student-built views render deterministic, syllabus-aligned data.

**WF-7. Historical architectural decision records for baseline trade-offs.** `docs/decisions/` contains sequential, immutable `historical` Architectural Decision Records (`0001-zero-backend-client-architecture-ADR.md` and `0002-syllabus-ordered-progressive-specs-ADR.md`, `type: decision`, `authority: historical`, `status: active`) recording (a) the zero-backend, client-side Next.js architecture chosen for instant clone-and-run workshop reliability, and (b) ordering progressive application specifications around the teaching syllabus rather than traditional software layers, along with rejected alternatives and accepted trade-offs.

Capturing settled architectural trade-offs as `historical` decisions teaches students how `Decisions` differ from ongoing `Core` constraints while stopping coding agents from introducing backend services or re-sequencing lab boundaries.

### Self-referential starter shell and typed seams

**WF-8. Self-referential Workshop Companion starter shell and syllabus navigation slots.** `app/layout.tsx`, `app/page.tsx`, and starter UI components in `app/components/` render a clean **Progressive Context Workshop** companion console shell using the Google Cloud-inspired light palette, providing header branding, collapsible sidebar navigation, a starter workshop overview, and dedicated navigation slots for the three syllabus views—without authentication toggles or hardcoded sample document counters. Completing the three bounded labs brings the student's local `http://localhost:3000` application to match the interactive Workshop Companion & Progressive Context Explorer presented on screen by the instructor.

Making the workshop presentation console itself the artifact students assemble turns abstract context-hierarchy lessons into immediate visual feedback at `localhost:3000` while starting from a clean, distraction-free baseline.

**WF-9. Pre-established typed seams, clean compilation, and three-hour runtime budget.** Shared TypeScript interfaces and deterministic curriculum data modules in `lib/` (implementing `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` and `docs/context/SCHEMA.md`) and component seam directories in `app/components/` exist on disk in the starter state, compile with zero errors under `npm run typecheck` and `npm run build`, and bound the three downstream student labs to compact client-side view implementations that fit comfortably inside a three-hour class window including live LLM execution time.

Pre-supplying typed `lib/` modules and `app/components/` boundaries keeps downstream `Specs` and `Plans` anchored to existing repository paths and prevents live classroom agent runs from spending time and tokens scaffolding shared boilerplate.

## Settled without asking

- **Default.** Assigned sequential rule identifiers `WF-1` through `WF-9` under the requested `WF-` prefix after verifying `docs/specs/` contains no prior specifications or rule prefixes.
- **Derived (package.json, tsconfig.json, docs/context/CONVENTIONS.md).** Grounded `WF-4`, `WF-8`, and `WF-9` in the repository's existing Next.js `16.3.5` App Router, React `19.3.0`, Tailwind CSS `4.3.3`, strict TypeScript (`@/*` path alias), and Google Cloud light-theme palette.
- **Derived (docs/context/CONSTRAINTS.md, app/layout.tsx, app/page.tsx).** Included `app/layout.tsx` metadata alongside `app/page.tsx` in `WF-2` and `WF-8`, and excluded the starter template's `Sign In`/`Sign Out` toggle and static sample-document counters because the project has no authentication or backend state.
- **Default.** Left `docs/context/INFRASTRUCTURE.md` out of `WF-4` because the file does not exist on disk and a zero-backend `localhost:3000` workshop has no cloud deployment environments to describe.
- **Default.** Excluded `CHANGELOG.md`'s existing `## 0.1.0 - Seeded Release` section from `WF-2` retroactive scrubbing and directed foundation updates to `## Unreleased` so `historical` changelog immutability holds.
- **Default.** Named the two foundational ADRs in `WF-7` as `0001-zero-backend-client-architecture-ADR.md` and `0002-syllabus-ordered-progressive-specs-ADR.md` after confirming `docs/decisions/` contains no existing records, and verified `docs/context/BRIEF.md`, `docs/context/SCHEMA.md`, and `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` are net-new files rather than existing conflicting documents.
- **Default.** Scoped frontmatter `describes` on this specification to `app/**` because `app/` exists on disk today whereas `lib/` will be created when the foundation plan is applied.

## Changes needed elsewhere

- **README.md.** Add `readme` YAML frontmatter (`authority: descriptive`, `status: active`), remove CR2 references, and rewrite the summary and directory map around the three-hour Progressive Context Workshop and Google Antigravity workflow.
- **CHANGELOG.md.** Add `changelog` YAML frontmatter (`authority: historical`, `status: active`) and record the Progressive Context Workshop foundation under `## Unreleased` while keeping `## 0.1.0 - Seeded Release` intact.
- **AGENTS.md.** Remove all `cr2`, `.cr2/`, and `.agents/skills/cr2-conformance` instructions, establish the student Antigravity context reading order (`AGENTS.md` → `Core` → `Knowledge` → `Decisions` → target `Spec` and `Plan`), and restrict required checks to `npm run typecheck` and `npm run build`.
- **docs/context/GLOSSARY.md.** Add `glossary` YAML frontmatter (`authority: prescriptive`, `status: active`), replace `CR2 Specification Suite` and `Seed Template` entries, and define canonical Progressive Context Architecture vocabulary (`Context Pyramid`, `Authority`, `Thin Spec`, `Execution Plan`, `Workshop Companion`).
- **docs/context/CONVENTIONS.md.** Add `conventions` YAML frontmatter (`authority: prescriptive`, `status: active`) and document each convention with its reason across Google Cloud-inspired Tailwind v4 tokens, strict TypeScript practices, and progressive-disclosure spec lineage.
- **docs/context/CONSTRAINTS.md.** Add `constraints` YAML frontmatter (`authority: prescriptive`, `status: active`), replace `Canonical CR2 Document Locations` with tool-agnostic Progressive Context Architecture folder and authority constraints, and add explicit violation checks for zero-backend and zero-CR2 boundaries.
- **docs/context/ARCH.md.** Add `arch` YAML frontmatter (`authority: descriptive`, `status: active`, `describes: [app/**, lib/**]`), remove CR2, OAuth/Firebase Auth, and Google Cloud API seam descriptions, and document the client-side Workshop Companion shell, `lib/` curriculum data modules, and three syllabus view seams.

## Open Questions

- **Three syllabus views and plan-authoring split.** Should the three progressive labs lock in as View 1 (*Context Pyramid & Authority Explorer*), View 2 (*Thin Spec & Plan Lineage Comparator*), and View 3 (*Project Readiness Scorecard*), with Labs 1–2 executing pre-baked `Plans` and Lab 3 having students generate their own `Plan` from a thin `Spec`? Recommended: Lock those exact three views with pre-baked `Plans` for Labs 1–2 and student-generated `Plan` authoring in Lab 3, because each view directly illustrates the syllabus concept just presented while keeping total agent runtime under twenty minutes and giving students hands-on practice deriving a plan after seeing two worked examples.
- **Unbuilt syllabus tab behavior in the starter shell.** Before a student runs a given lab's `Plan`, should `app/page.tsx` show all three syllabus tabs in the sidebar and render a guided placeholder card pointing to that lab's `Spec` and `Plan`, or hide unbuilt tabs until each lab is applied? Recommended: Show all three syllabus navigation slots up front with a guided lab-readiness placeholder card, because visible slots orient students to the full workshop arc and allow each lab plan to replace an isolated view seam without repeatedly editing shared navigation state.
- **Standalone HTML lab guides in `docs/publish/`.** Alongside the self-building Next.js Workshop Companion application, should the repository also include standalone self-contained HTML instructor and student lab guides in `docs/publish/*-PUB.html`, or keep all lab instructions inside `README.md` and the Next.js app? Recommended: Ship concise standalone HTML lab guides in `docs/publish/*-PUB.html`, because static browser-ready handouts give students copyable Antigravity prompts and step-by-step orientation even while their local Next.js app is still in its starter state or rebuilding.
- **Packaging boundary for `.agents/skills/cr2-conformance`.** Because Google Antigravity automatically discovers workspace skills under `.agents/skills/*/SKILL.md` even when unreferenced in `AGENTS.md`, should the foundation plan delete `.agents/skills/cr2-conformance/` in this repository now, or retain it during authoring and strip `.agents/skills/` and `.cr2/` when publishing the student starter branch? Recommended: Retain `.agents/skills/cr2-conformance/` during authoring and strip `.agents/skills/` and `.cr2/` when publishing the student starter branch, because keeping the skill on the authoring branch preserves local validation while guaranteeing students clone a clean tree with zero hidden CR2 skill prompts.
