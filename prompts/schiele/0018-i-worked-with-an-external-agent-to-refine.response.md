---
run: schiele/0018
at: 2026-12-07T15:28:13.969Z
mode: revise
agent: revise
model: agy:gemini-4-carbon
target: docs/specs/active/workshop-foundation-SPEC.md
template: revise
prompt-sha: faadf09a768a
template-sha: 96969752aebb
commit: b3912f6+
attachments: []
read:
  - AGENTS.md
  - docs/specs/active/workshop-foundation-SPEC.md
outcome: success
usage:
  input: 25367
  output: 8578
  peak: 25367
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
  - run: schiele/0012
    at: 2026-12-07T14:10:18.459Z
    mode: revise
---

# Workshop foundation

`context-workshop` is a portable three-hour hands-on workshop repository teaching engineers how to pair Google Antigravity as an execution harness with progressive-disclosure spec trees and plan-driven execution. Rather than relying on static slideware or an abstract document-taxonomy inspector, the application serves as both the instructor's interactive, slide-replacing presentation medium and the hands-on lab environment that students progressively assemble across three chapters: **The Antigravity Harness & Ecosystem**, **The Spec Tree & Progressive Disclosure**, and **Plan-Driven Execution & The Ephemeral Code Layer**. This foundational specification establishes the tool-agnostic repository guardrails, YAML frontmatter conventions, pre-built `Root`, `Core`, `Knowledge`, and `Decisions` context hierarchy, and clean starter Next.js application shell and typed seams upon which the three syllabus-ordered student labs build.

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

**WF-6. Prescriptive workshop curriculum knowledge contract.** `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` defines the canonical three-chapter workshop dataset in Open Knowledge Format (`type: knowledge`, `format: open-knowledge-format/1.0`, `authority: prescriptive`, `source: manual`, `status: active`), specifying typed schemas and domain invariants across all three syllabus modules rendered by the Next.js views:
- **Module 1 (The Antigravity Harness & Ecosystem):** Antigravity runtime modes (CLI vs. 2.0), model selection profiles for reasoning versus mechanical execution, Model Context Protocol (MCP) server schemas and tool discovery, skills placement taxonomy (cloud vs. workspace vs. repo), and "first empty prompt" anti-patterns.
- **Module 2 (The Spec Tree & Progressive Disclosure):** Spec tree node hierarchy (`Root` → `Core` → `Knowledge` → `Specs`, alongside `Decisions` context), narrative authoring workflows (storytelling, dictation, cross-domain versatility, and the collaborative spec fallback), data persistence boundary decision criteria (in-spec local truth vs. external metadata URIs discovered via MCP), and progressive citation links.
- **Module 3 (Plan-Driven Execution & The Ephemeral Code Layer):** Atomic plan execution states, diff-gated autonomy rules, disposable/ephemeral code lifecycle stages, verification loop checklists (`npm run typecheck` and `npm run build`), and student-generated plan authoring prompts.

Separating structured curriculum content and entity invariants into a single prescriptive `Knowledge` contract prevents feature specifications from bloating with inline copy tables and grounds all three interactive presentation and lab views in deterministic, workflow-authentic data.

**WF-7. Historical architectural decision records for baseline trade-offs.** `docs/decisions/` contains sequential, immutable `historical` Architectural Decision Records (`0001-zero-backend-client-architecture-ADR.md` and `0002-syllabus-ordered-progressive-specs-ADR.md`, `type: decision`, `authority: historical`, `status: active`) recording (a) the zero-backend, client-side Next.js architecture chosen for instant clone-and-run workshop reliability, and (b) ordering progressive application specifications around the teaching syllabus rather than traditional software layers, along with rejected alternatives and accepted trade-offs.

Capturing settled architectural trade-offs as `historical` decisions teaches students how `Decisions` differ from ongoing `Core` constraints while stopping coding agents from introducing backend services or re-sequencing lab boundaries.

### Self-referential starter shell and typed seams

**WF-8. Self-referential Workshop Companion starter shell and syllabus navigation slots.** `app/layout.tsx`, `app/page.tsx`, and starter UI components in `app/components/` render a clean **Progressive Context Workshop** slide-replacing presentation and lab console shell using the Google Cloud-inspired light palette, providing header branding, collapsible sidebar navigation, a starter workshop overview, and dedicated navigation slots for the three interactive syllabus views—without authentication toggles or hardcoded sample document counters:
- **View 1 — `Harness & Tooling Explorer`:** Interactive Google Antigravity runtime mode switcher, MCP tool drawer, reasoning-versus-execution model selector, and empty-prompt visualizer.
- **View 2 — `Spec Tree & Knowledge Canvas`:** Interactive node-based spec graph, progressive citation visualizer, and live in-spec-versus-MCP URI boundary resolver.
- **View 3 — `Plan Runner & Diff-Gate Studio`:** Step-by-step atomic plan execution visualizer, side-by-side diff inspector, and live compilation verification check.

Completing the three bounded labs brings the student's local `http://localhost:3000` application to match the interactive presentation environment demonstrated on screen by the instructor, turning each chapter's harness, spec-tree, and plan-execution concepts into immediate visual feedback on a distraction-free baseline.

**WF-9. Pre-established typed seams, progressive lab plan split, and three-hour runtime budget.** Shared TypeScript interfaces and deterministic curriculum data modules in `lib/` (implementing `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` and `docs/context/SCHEMA.md`) and view-scoped component seam directories in `app/components/` for `Harness & Tooling Explorer`, `Spec Tree & Knowledge Canvas`, and `Plan Runner & Diff-Gate Studio` exist on disk in the starter state and compile with zero errors under `npm run typecheck` and `npm run build`. Labs 1 and 2 supply pre-baked `Plans` that scaffold `Harness & Tooling Explorer` and `Spec Tree & Knowledge Canvas`, whereas Lab 3 requires students to prompt Google Antigravity to generate and execute their own `Plan` from the thin `Spec` for `Plan Runner & Diff-Gate Studio`, bounding all three view implementations comfortably inside a three-hour class window including live LLM execution time.

Pre-supplying typed `lib/` modules and isolated `app/components/` view boundaries prevents live classroom runs from spending time scaffolding shared boilerplate while letting students observe two worked `Spec`-to-`Plan` executions before authoring and diff-gating a plan themselves.

## Settled without asking

- **Resolved.** Reconciled Module 2's `Root` → `Core` → `Knowledge` → `Specs` spec-tree graph in `WF-6` with the repository-wide reading order in `WF-5` and `WF-7` by noting `Decisions` alongside the node hierarchy and keeping `Plans` in Module 3.
- **Resolved.** Folded the settled three-chapter view progression and plan-authoring split (pre-baked `Plans` for Labs 1–2, student-generated `Plan` in Lab 3) directly into `WF-8` and `WF-9` and removed the resolved question from `Open Questions`.

## Changes needed elsewhere

- **README.md.** Add `readme` YAML frontmatter (`authority: descriptive`, `status: active`), remove CR2 references, and rewrite the summary and directory map around the three-hour slide-replacing Progressive Context Workshop, Google Antigravity harness workflow, and the three interactive lab views (`Harness & Tooling Explorer`, `Spec Tree & Knowledge Canvas`, `Plan Runner & Diff-Gate Studio`).
- **CHANGELOG.md.** Add `changelog` YAML frontmatter (`authority: historical`, `status: active`) and record the Progressive Context Workshop foundation under `## Unreleased` while keeping `## 0.1.0 - Seeded Release` intact.
- **AGENTS.md.** Remove all `cr2`, `.cr2/`, and `.agents/skills/cr2-conformance` instructions, establish the student Antigravity context reading order (`AGENTS.md` → `Core` → `Knowledge` → `Decisions` → target `Spec` and `Plan`), and restrict required checks to `npm run typecheck` and `npm run build`.
- **docs/context/GLOSSARY.md.** Add `glossary` YAML frontmatter (`authority: prescriptive`, `status: active`), replace `CR2 Specification Suite` and `Seed Template` entries, and define canonical Progressive Context Architecture and curriculum vocabulary (`Antigravity Harness`, `Spec Tree`, `Knowledge Boundary & MCP URI`, `Atomic Execution Plan`, `Diff-Gated Autonomy`, `Ephemeral Code Layer`, `Workshop Companion`).
- **docs/context/CONVENTIONS.md.** Add `conventions` YAML frontmatter (`authority: prescriptive`, `status: active`) and document each convention with its reason across Google Cloud-inspired Tailwind v4 tokens, strict TypeScript practices, narrative `Spec Tree` progressive-disclosure citations, in-spec versus MCP URI data boundaries, and view-scoped component seams.
- **docs/context/CONSTRAINTS.md.** Add `constraints` YAML frontmatter (`authority: prescriptive`, `status: active`), replace `Canonical CR2 Document Locations` with tool-agnostic Progressive Context Architecture folder and authority constraints, and add explicit violation checks for zero-backend and zero-CR2 boundaries.
- **docs/context/ARCH.md.** Add `arch` YAML frontmatter (`authority: descriptive`, `status: active`, `describes: [app/**, lib/**]`), remove CR2, OAuth/Firebase Auth, and Google Cloud API seam descriptions, and document the client-side slide-replacing Workshop Companion shell, `lib/` three-module curriculum data contracts, and the component seams for `Harness & Tooling Explorer`, `Spec Tree & Knowledge Canvas`, and `Plan Runner & Diff-Gate Studio`.

## Open Questions

- **Unbuilt syllabus tab behavior in the starter shell.** Before a student runs a given lab's `Plan`, should `app/page.tsx` show all three syllabus tabs in the sidebar and render a guided placeholder card pointing to that lab's `Spec` and `Plan`, or hide unbuilt tabs until each lab is applied? Recommended: Show all three syllabus navigation slots up front with a guided lab-readiness placeholder card, because visible slots orient students to the full workshop arc and allow each lab plan to replace an isolated view seam without repeatedly editing shared navigation state.
- **Standalone HTML lab guides in `docs/publish/`.** Alongside the self-building Next.js Workshop Companion application, should the repository also include standalone self-contained HTML instructor and student lab guides in `docs/publish/*-PUB.html`, or keep all lab instructions inside `README.md` and the Next.js app? Recommended: Ship concise standalone HTML lab guides in `docs/publish/*-PUB.html`, because static browser-ready handouts give students copyable Antigravity prompts and step-by-step orientation even while their local Next.js app is still in its starter state or rebuilding.
- **Packaging boundary for `.agents/skills/cr2-conformance`.** Because Google Antigravity automatically discovers workspace skills under `.agents/skills/*/SKILL.md` even when unreferenced in `AGENTS.md`, should the foundation plan delete `.agents/skills/cr2-conformance/` in this repository now, or retain it during authoring and strip `.agents/skills/` and `.cr2/` when publishing the student starter branch? Recommended: Retain `.agents/skills/cr2-conformance/` during authoring and strip `.agents/skills/` and `.cr2/` when publishing the student starter branch, because keeping the skill on the authoring branch preserves local validation while guaranteeing students clone a clean tree with zero hidden CR2 skill prompts.
