---
type: plan
title: Workshop foundation
authority: prescriptive
status: active
parent: docs/specs/active/workshop-foundation-SPEC.md
describes:
  - README.md
  - CHANGELOG.md
  - AGENTS.md
  - docs/context/BRIEF.md
  - docs/context/GLOSSARY.md
  - docs/context/CONVENTIONS.md
  - docs/context/CONSTRAINTS.md
  - docs/context/SCHEMA.md
  - docs/context/ARCH.md
  - docs/knowledge/workshop-curriculum-KNOWLEDGE.md
  - docs/decisions/0001-zero-backend-client-architecture-ADR.md
  - docs/decisions/0002-syllabus-ordered-progressive-specs-ADR.md
  - lib/types.ts
  - lib/curriculum.ts
  - lib/index.ts
  - app/layout.tsx
  - app/page.tsx
  - app/components/WorkshopOverview.tsx
  - app/components/GhostedLabPreview.tsx
  - app/components/harness-explorer/HarnessExplorerView.tsx
  - app/components/spec-tree-canvas/SpecTreeCanvasView.tsx
  - app/components/plan-runner-studio/PlanRunnerStudioView.tsx
  - docs/publish/workshop-guide-PUB.html
  - docs/publish/lab-01-PUB.html
  - docs/publish/lab-02-PUB.html
  - docs/publish/lab-03-PUB.html
provenance:
  - run: schiele/0021
    at: 2026-12-07T15:40:39.134Z
    mode: create
  - run: schiele/0022
    at: 2026-12-07T15:43:49.325Z
    mode: revise
  - written: charles-schiele/apply-workshop-foundation-plan
    at: 2026-12-07T16:01:00Z
    mode: apply
steps:
  total: 7
  completed: [1, 2, 3, 4, 5, 6, 7]
  current: null
  status:
    1: { state: "completed", written: "charles-schiele/apply-workshop-foundation-plan", at: "2026-12-07T15:48:22Z" }
    2: { state: "completed", written: "charles-schiele/apply-workshop-foundation-plan", at: "2026-12-07T15:50:33Z" }
    3: { state: "completed", written: "charles-schiele/apply-workshop-foundation-plan", at: "2026-12-07T15:52:00Z" }
    4: { state: "completed", written: "charles-schiele/apply-workshop-foundation-plan", at: "2026-12-07T15:54:32Z" }
    5: { state: "completed", written: "charles-schiele/apply-workshop-foundation-plan", at: "2026-12-07T15:56:01Z" }
    6: { state: "completed", written: "charles-schiele/apply-workshop-foundation-plan", at: "2026-12-07T15:57:31Z" }
    7: { state: "completed", written: "charles-schiele/apply-workshop-foundation-plan", at: "2026-12-07T16:00:22Z" }
---

# Workshop Foundation — Implementation Plan

Implements the Workshop foundation spec (`docs/specs/active/workshop-foundation-SPEC.md`) in alignment with the active design system (`docs/design/active/workshop-companion-design-system-DESIGN.md`).

## 0. The delta

| Spec Rule | Current Implementation | Planned Change |
|---|---|---|
| WF-1 | `AGENTS.md` instructs reading `.agents/skills/cr2-conformance/SKILL.md` and running `check.mjs`; `README.md`, `CHANGELOG.md`, `docs/context/*`, and `app/page.tsx` reference CR2. | Remove all student-facing CR2 and conformance-skill dependencies from docs, `AGENTS.md`, and UI while leaving `.agents/skills/cr2-conformance/` intact in the authoring workspace for out-of-band export cleansing. |
| WF-2 | `app/layout.tsx`, `app/page.tsx`, `README.md`, `AGENTS.md`, `docs/context/GLOSSARY.md`, `docs/context/CONSTRAINTS.md`, and `docs/context/ARCH.md` use CR2 and official Google Cloud console terminology. | Replace all CR2, `.cr2/`, and official corporate branding copy with tool-agnostic Progressive Context Architecture and unofficial Workshop Companion terminology across `app/`, `README.md`, `AGENTS.md`, `docs/context/*`, `docs/knowledge/*`, `docs/decisions/*`, and `docs/publish/*`. |
| WF-3 | `README.md`, `CHANGELOG.md`, and existing `docs/context/*` files have no YAML frontmatter; `AGENTS.md` is plain Markdown without frontmatter. | Add curated YAML frontmatter (`type`, `title`, `authority`, `status`, plus `describes` where applicable) to `README.md`, `CHANGELOG.md`, and all new/updated `docs/**` Markdown files; keep `AGENTS.md` plain Markdown without frontmatter. |
| WF-4 | `docs/context/BRIEF.md` and `docs/context/SCHEMA.md` do not exist; `README.md`, `CHANGELOG.md`, `GLOSSARY.md`, `CONVENTIONS.md`, `CONSTRAINTS.md`, and `ARCH.md` hold seeded CR2 template content. | Create `BRIEF.md` and `SCHEMA.md` and rewrite `README.md`, `CHANGELOG.md`, `GLOSSARY.md`, `CONVENTIONS.md`, `CONSTRAINTS.md`, and `ARCH.md` around the three-chapter workshop, `docs/design/active/workshop-companion-design-system-DESIGN.md` tokens, strict TypeScript rules, zero-backend constraints, and progressive-disclosure citations. |
| WF-5 | `AGENTS.md` requires CR2 conformance checks and forbids editing `.cr2/`. | Rewrite `AGENTS.md` with the student progressive-disclosure reading order (`AGENTS.md` → `docs/context/*` → `docs/knowledge/*` → `docs/decisions/*` → target `Spec` and `Plan`), standard verification (`npm run typecheck`, `npm run build`), and guardrails against editing `.env`, `.git/`, or `historical` records. |
| WF-6 | `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` does not exist. | Create `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` in Open Knowledge Format (`open-knowledge-format/1.0`, `authority: prescriptive`, `source: manual`, `status: active`) defining typed schemas and domain invariants for Modules 1, 2, and 3. |
| WF-7 | `docs/decisions/` contains neither `0001-zero-backend-client-architecture-ADR.md` nor `0002-syllabus-ordered-progressive-specs-ADR.md`. | Create both `historical` ADRs in `docs/decisions/` documenting the zero-backend client-side Next.js architecture and syllabus-ordered progressive specifications, with alternatives and consequences. |
| WF-8 | `app/layout.tsx` and `app/page.tsx` render a seeded Google Cloud / CR2 Companion Console with a `Sign In`/`Sign Out` toggle, `CE` avatar, and hardcoded sample document counters; `app/components/` does not exist. | Refactor `app/layout.tsx` and `app/page.tsx` and add starter shell components in `app/components/` rendering the unofficial `Progressive Context Workshop` light-mode shell, overview, and clickable ghosted-out preview tabs for Labs 1–3 pointing to their specs and plans. |
| WF-9 | `lib/` and `app/components/` do not exist on disk. | Create typed TypeScript interfaces (`lib/types.ts`) and deterministic three-module curriculum datasets (`lib/curriculum.ts`, `lib/index.ts`), plus isolated view-scoped seam directories under `app/components/` (`harness-explorer/`, `spec-tree-canvas/`, `plan-runner-studio/`) compiling cleanly under `npm run typecheck` and `npm run build`. |
| WF-10 | `docs/publish/` has no standalone HTML lab guides. | Create self-contained offline HTML guides (`docs/publish/workshop-guide-PUB.html`, `docs/publish/lab-01-PUB.html`, `docs/publish/lab-02-PUB.html`, `docs/publish/lab-03-PUB.html`) with copyable Google Antigravity prompts and step-by-step walk-throughs. |

## 1. Establish Root documentation and student `AGENTS.md`

**Files:** modified `README.md`, modified `CHANGELOG.md`, modified `AGENTS.md`.

- Rewrite `README.md` with `readme` YAML frontmatter (`type: readme`, `title: context-workshop`, `authority: descriptive`, `status: active`), removing all CR2 and official Google Cloud console references and documenting the three-hour slide-replacing Progressive Context Workshop, Google Antigravity workflow, local startup (`npm install && npm run dev`), and directory map (`app/`, `lib/`, `docs/context/`, `docs/knowledge/`, `docs/decisions/`, `docs/specs/`, `docs/plans/`, `docs/publish/`).
- Update `CHANGELOG.md` with `changelog` YAML frontmatter (`type: changelog`, `title: Changelog`, `authority: historical`, `status: active`) and add an `## Unreleased` section recording the Progressive Context Workshop foundation while keeping `## 0.1.0 - Seeded Release` unchanged.
- Rewrite `AGENTS.md` as plain Markdown with no YAML frontmatter, specifying the progressive-disclosure reading order (`AGENTS.md` → `docs/context/*` → `docs/knowledge/*` → `docs/decisions/*` → target `Spec` and `Plan`), setting `npm run typecheck` and `npm run build` as the sole pre-completion verification commands, forbidding edits to `.env`, `.git/`, and `historical` records, and removing all references to CR2, `.cr2/`, and `cr2-conformance`.

**Done when:** `README.md` and `CHANGELOG.md` start with valid curated YAML frontmatter, `AGENTS.md` has no frontmatter, and grepping `README.md`, `AGENTS.md`, and the `## Unreleased` section of `CHANGELOG.md` returns zero matches for `CR2`, `.cr2/`, or `cr2-conformance`.

## 2. Author and align Core context documents

**Files:** new `docs/context/BRIEF.md`, new `docs/context/SCHEMA.md`, modified `docs/context/GLOSSARY.md`, modified `docs/context/CONVENTIONS.md`, modified `docs/context/CONSTRAINTS.md`, modified `docs/context/ARCH.md`.

- Create `docs/context/BRIEF.md` (`type: brief`, `authority: prescriptive`, `status: active`) defining the workshop's three-chapter pedagogical purpose, target engineering audience, slide-replacing companion model, and explicit non-goals (no backend/database, no official Google corporate branding, no CR2 dependency).
- Rewrite `docs/context/GLOSSARY.md` (`type: glossary`, `authority: prescriptive`, `status: active`) replacing `CR2 Specification Suite` and `Seed Template` with canonical Progressive Context Architecture entries (`Antigravity Harness`, `Spec Tree`, `Knowledge Boundary & MCP URI`, `Atomic Execution Plan`, `Diff-Gated Autonomy`, `Ephemeral Code Layer`, `Workshop Companion`), each stating what it means and what it does not mean.
- Rewrite `docs/context/CONVENTIONS.md` (`type: conventions`, `authority: prescriptive`, `status: active`) documenting each convention with its reason: citing `docs/design/active/workshop-companion-design-system-DESIGN.md` for light-mode Tailwind CSS v4 tokens (`#1a73e8`, `#202124`, `#5f6368`, `#f8f9fa`, `#ffffff`, `#dadce0`, `#e8f0fe`) and unofficial branding, strict TypeScript (`strict: true`, no `any`, `@/*` aliases), progressive-disclosure citation rules (downstream `Specs` cite `Core` and `Knowledge` rather than duplicating tokens or schemas), in-spec vs. MCP URI data boundaries, and view-scoped component seams under `app/components/`.
- Rewrite `docs/context/CONSTRAINTS.md` (`type: constraints`, `authority: prescriptive`, `status: active`) replacing `Canonical CR2 Document Locations` with tool-agnostic Progressive Context Architecture directory/authority constraints, zero-backend client-side boundaries, and zero-CR2/conformance-skill student portability constraints, each with rule, rationale, and observable violation check.
- Create `docs/context/SCHEMA.md` (`type: schema`, `authority: descriptive`, `status: active`, `describes: [lib/types.ts, lib/curriculum.ts]`) documenting shared TypeScript interfaces and field tables for syllabus navigation metadata and all Module 1, 2, and 3 curriculum entities.
- Rewrite `docs/context/ARCH.md` (`type: arch`, `authority: descriptive`, `status: active`, `describes: [app/**, lib/**]`) removing CR2, OAuth/Firebase Auth, and Google Cloud API seams and documenting the client-side Workshop Companion shell, `lib/` curriculum data contracts, and view-scoped component seams for `Harness & Tooling Explorer`, `Spec Tree & Knowledge Canvas`, and `Plan Runner & Diff-Gate Studio`.

**Done when:** All six files exist in `docs/context/` with valid YAML frontmatter, zero occurrences of `CR2`, `.cr2/`, `OAuth`, or `Firebase Auth` remain across `docs/context/*`, and `CONVENTIONS.md` and `ARCH.md` cite `docs/design/active/workshop-companion-design-system-DESIGN.md`.

## 3. Create the prescriptive curriculum Knowledge contract and historical ADRs

**Files:** new `docs/knowledge/workshop-curriculum-KNOWLEDGE.md`, new `docs/decisions/0001-zero-backend-client-architecture-ADR.md`, new `docs/decisions/0002-syllabus-ordered-progressive-specs-ADR.md`.

- Create `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` (`type: knowledge`, `title: Workshop curriculum`, `format: open-knowledge-format/1.0`, `authority: prescriptive`, `source: manual`, `status: active`, `describes: [lib/types.ts, lib/curriculum.ts]`) defining the Open Knowledge Resource descriptor, entity field tables, deterministic datasets, and domain invariants for:
  - **Module 1 (The Antigravity Harness & Ecosystem):** Antigravity runtime modes (CLI vs. 2.0), reasoning vs. mechanical execution model profiles, MCP server schemas and tool discovery, skills placement taxonomy (cloud vs. workspace vs. repo), and "first empty prompt" anti-patterns.
  - **Module 2 (The Spec Tree & Progressive Disclosure):** Spec tree node hierarchy (`Root` → `Core` → `Knowledge` → `Specs`, plus `Decisions`), narrative authoring workflows (storytelling, dictation, cross-domain versatility, collaborative spec fallback), persistence boundary criteria (in-spec local truth vs. external MCP URIs), and progressive citation links.
  - **Module 3 (Plan-Driven Execution & The Ephemeral Code Layer):** Atomic plan execution states, diff-gated autonomy rules, disposable/ephemeral code lifecycle stages, verification loop checklists (`npm run typecheck`, `npm run build`), and student-generated plan authoring prompts.
- Create `docs/decisions/0001-zero-backend-client-architecture-ADR.md` (`type: decision`, `authority: historical`, `status: active`) recording the zero-backend client-side Next.js decision, rejected server/database alternatives, and accepted trade-offs.
- Create `docs/decisions/0002-syllabus-ordered-progressive-specs-ADR.md` (`type: decision`, `authority: historical`, `status: active`) recording the decision to order progressive application specs around the three-chapter teaching syllabus (pre-baked plans for Labs 1–2, student-authored plan for Lab 3) instead of traditional software layers.

**Done when:** `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` declares `format: open-knowledge-format/1.0` and covers all Module 1–3 schemas and invariants aligned with `docs/context/SCHEMA.md`, and both ADRs exist in `docs/decisions/` with `authority: historical` and complete Context, Decision, Alternatives, and Consequences sections.

## 4. Build pre-established typed `lib/` seams and deterministic curriculum data

**Files:** new `lib/types.ts`, new `lib/curriculum.ts`, new `lib/index.ts`.

- Create `lib/types.ts` declaring strict TypeScript interfaces and union types (zero `any` usage) matching `docs/context/SCHEMA.md` and `docs/knowledge/workshop-curriculum-KNOWLEDGE.md`, including `WorkshopViewId` (`"overview" | "harness-explorer" | "spec-tree-canvas" | "plan-runner-studio"`), `SyllabusModuleMeta` (chapter number, title, subtitle, `status: "ready" | "ghosted"`, `specPath`, `planPath`, `planMode: "pre-baked" | "student-authored"`, `timeBudgetMinutes`, `previewCapabilities`), and typed structures for Modules 1, 2, and 3.
- Create `lib/curriculum.ts` exporting deterministic, read-only curriculum constants (`WORKSHOP_OVERVIEW`, `SYLLABUS_MODULES`, `MODULE_1_HARNESS_DATA`, `MODULE_2_SPEC_TREE_DATA`, `MODULE_3_PLAN_RUNNER_DATA`) satisfying all domain invariants in `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` and totaling the three-hour (`180`-minute) class runtime budget across the three labs.
- Create `lib/index.ts` re-exporting public types and curriculum data for `@/lib` imports.

**Done when:** `npm run typecheck` exits with code 0, no `any` appears in `lib/`, and every entity defined in `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` is represented in `lib/types.ts` and populated in `lib/curriculum.ts`.

## 5. Scaffold view-scoped component seams and ghosted preview panels

**Files:** new `app/components/GhostedLabPreview.tsx`, new `app/components/harness-explorer/HarnessExplorerView.tsx`, new `app/components/spec-tree-canvas/SpecTreeCanvasView.tsx`, new `app/components/plan-runner-studio/PlanRunnerStudioView.tsx`.

- Create `app/components/GhostedLabPreview.tsx` (`"use client";`) rendering an un-dimmed lab orientation banner (chapter title, time budget, plan mode badge, and inline monospace pointers `font-mono text-xs bg-[#f1f3f4]` to the upcoming `Spec` and `Plan` files) above a dimmed, non-functional wireframe container (`opacity-50 pointer-events-none select-none` with `aria-disabled="true"` on preview controls) adhering to `docs/design/active/workshop-companion-design-system-DESIGN.md`.
- Create starter view components in each isolated seam directory:
  - `app/components/harness-explorer/HarnessExplorerView.tsx` rendering the ghosted preview of the Antigravity runtime mode switcher, MCP tool drawer, reasoning-vs-execution model selector, and empty-prompt visualizer.
  - `app/components/spec-tree-canvas/SpecTreeCanvasView.tsx` rendering the ghosted preview of the node-based spec graph, progressive citation visualizer, and in-spec-vs-MCP URI boundary resolver.
  - `app/components/plan-runner-studio/PlanRunnerStudioView.tsx` rendering the ghosted preview of the atomic plan execution visualizer, side-by-side diff inspector, and compilation verification check.
- Use inline 16px/20px SVGs (`fill="currentColor"` or `stroke="currentColor"`), pair semantic badge colors with visible text labels, and avoid any CR2 or official Google Cloud branding.

**Done when:** All three seam directories exist under `app/components/`, export their respective starter components, compile cleanly under `npm run typecheck`, and render dimmed non-interactive preview layouts citing each lab's upcoming spec and plan.

## 6. Refactor the Workshop Companion starter shell

**Files:** modified `app/layout.tsx`, modified `app/page.tsx`, new `app/components/WorkshopOverview.tsx`.

- Update `app/layout.tsx` metadata (`title: "Progressive Context Workshop — Companion Console"`, tool-agnostic Progressive Context Architecture description) and apply light-mode body classes (`min-h-screen bg-[#f8f9fa] text-[#202124] antialiased`) consistent with `app/globals.css` and `docs/design/active/workshop-companion-design-system-DESIGN.md`.
- Create `app/components/WorkshopOverview.tsx` rendering the starter overview panel sourced from `WORKSHOP_OVERVIEW` and `SYLLABUS_MODULES` in `@/lib`: workshop summary, three-hour runtime budget indicator, progressive-disclosure reading order strip, and three clickable chapter cards opening each lab's ghosted preview—with no hardcoded sample document counters.
- Refactor `app/page.tsx` (`"use client";`) into the self-referential Workshop Companion shell matching `docs/design/active/workshop-companion-design-system-DESIGN.md`:
  - Top `h-12` header (`bg-white border-b border-[#dadce0] px-4 shadow-xs`) with sidebar toggle button (`aria-label="Toggle navigation"`), neutral inline SVG mark (removing the `"G"` badge), `Progressive Context Workshop` title, subtle `Unofficial Workshop` pill (`bg-[#f1f3f4] text-[#5f6368] text-[11px] font-medium`), and a lightweight non-auth lab readiness pill (`0 / 3 Labs Built`)—removing the `Sign In`/`Sign Out` button, `Active Session` dot, and `CE` avatar.
  - Collapsible left sidebar (`w-64` expanded / `w-16` collapsed, `transition-all duration-200`, `border-r border-[#dadce0] bg-white`) with semantic `<nav>` `<button>` tabs (`focus-visible:ring-2 focus-visible:ring-[#1a73e8]`, `aria-current="page"` when active) for `Workshop Overview`, `Harness & Tooling Explorer`, `Spec Tree & Knowledge Canvas`, and `Plan Runner & Diff-Gate Studio`, pairing unbuilt tabs with a `Preview` pill (`bg-[#fef7e0] text-[#b06000]`) and displaying a compact open-source notice in the sidebar footer.
  - Scrollable `<main className="flex-1 overflow-y-auto p-6">` with `mx-auto max-w-5xl space-y-6` rendering `WorkshopOverview` or the active view seam component.

**Done when:** `npm run typecheck` and `npm run build` succeed with zero errors; opening `http://localhost:3000` shows the light-mode `Progressive Context Workshop` shell with the `Unofficial Workshop` pill, zero CR2 or official Google Cloud branding, zero auth controls, and a collapsible sidebar where clicking each of the three syllabus tabs displays its ghosted, non-functional preview layout.

## 7. Create standalone offline HTML lab guides in `docs/publish/`

**Files:** new `docs/publish/workshop-guide-PUB.html`, new `docs/publish/lab-01-PUB.html`, new `docs/publish/lab-02-PUB.html`, new `docs/publish/lab-03-PUB.html`.

- Author four self-contained HTML5 documents with zero external CDN, font, or script dependencies, using embedded CSS matching the `Workshop Companion Design System` light-mode palette (`#f8f9fa`, `#ffffff`, `#dadce0`, `#202124`, `#5f6368`, `#1a73e8`), embedded vanilla JS for one-click "Copy Prompt" buttons with accessible status feedback, and `<meta>` / header metadata declaring `type: publication`, `authority: descriptive`, and `status: active`.
- Author `docs/publish/workshop-guide-PUB.html` covering the three-hour workshop agenda, Progressive Context Architecture overview, local setup (`npm install && npm run dev`), Antigravity context reading order, and relative links to the three lab guides.
- Author `docs/publish/lab-01-PUB.html` (`Harness & Tooling Explorer`), `docs/publish/lab-02-PUB.html` (`Spec Tree & Knowledge Canvas`), and `docs/publish/lab-03-PUB.html` (`Plan Runner & Diff-Gate Studio`) with step-by-step walk-throughs, copyable Google Antigravity prompts (executing pre-baked plans in Labs 1–2 and generating + diff-gating a student plan in Lab 3), and `npm run typecheck` / `npm run build` verification checklists.

**Done when:** Opening all four `.html` files directly from disk via `file://` in a browser renders cleanly offline with zero broken assets, working "Copy Prompt" buttons, and zero references to CR2 or `cr2-conformance`.

## 8. Choices the spec leaves open

1. **Client-side view state vs. Next.js sub-routes for syllabus tabs**: Keep navigation client-side in `app/page.tsx` using a typed `WorkshopViewId` state union so the header, collapsible sidebar, and `WorkshopOverview` stay mounted across tab switches and each lab's implementation stays isolated to its own directory under `app/components/`.
2. **Naming of `lib/` modules and `app/components/` seam directories**: Standardize on `lib/types.ts`, `lib/curriculum.ts`, `lib/index.ts`, and kebab-case view directories (`app/components/harness-explorer/`, `app/components/spec-tree-canvas/`, `app/components/plan-runner-studio/`) to keep downstream lab plans predictable and merge-conflict-free.
3. **Metadata encoding in standalone `.html` publications**: Encode `type: publication`, `authority: descriptive`, and `status: active` in HTML `<meta>` tags and a compact document header bar rather than leading `---` YAML blocks so browsers opening `docs/publish/*.html` directly via `file://` do not render raw YAML text.
4. **Responsive sidebar initialization**: Keep initial `sidebarOpen` state deterministic (`true`) during SSR/hydration and rely on the header toggle button plus single-column responsive card grids (`grid-cols-1 md:grid-cols-3`) below `768px` to avoid Next.js hydration mismatches.

## 9. Out of scope

- Building the interactive widgets for Lab 1 (`Harness & Tooling Explorer`), Lab 2 (`Spec Tree & Knowledge Canvas`), or Lab 3 (`Plan Runner & Diff-Gate Studio`) beyond their ghosted-out starter previews and typed `lib/` seams.
- Authoring the downstream Lab 1–3 feature specifications (`docs/specs/`) and pre-baked Lab 1 and Lab 2 implementation plans (`docs/plans/`).
- Implementing or executing the out-of-band export/cleansing pipeline that strips `.agents/skills/cr2-conformance/` and authoring state before publishing student branches (`WF-1`).
- Introducing backend API routes, databases, authentication providers, or external network/CDN dependencies.

## Settled without asking

- **Derived (`docs/design/active/workshop-companion-design-system-DESIGN.md`, `WF-2`, `WF-8`).** Styled the starter shell with the unofficial light-mode design system (`Unofficial Workshop` pill, neutral inline SVG icon, open-source sidebar footer, no Google `"G"` mark, no CR2 badges, no auth toggles).
- **Derived (`WF-1`, `WF-3`).** Retained `.agents/skills/cr2-conformance/` untouched in the authoring workspace for out-of-band export cleansing and kept `AGENTS.md` plain Markdown without YAML frontmatter while adding curated YAML frontmatter to `README.md`, `CHANGELOG.md`, and all `docs/**` Markdown files.
- **Derived (`WF-3`, `WF-10`).** Encoded publication metadata in HTML `<meta>` tags for `docs/publish/*.html` rather than raw YAML frontmatter so static guides open cleanly in any browser.
- **Default.** Split `lib/` into `lib/types.ts`, `lib/curriculum.ts`, and `lib/index.ts`, and placed each syllabus view in its own kebab-case directory under `app/components/` to isolate future lab diffs.

## Changes needed elsewhere

- **docs/specs/active/workshop-foundation-SPEC.md.** Optionally expand frontmatter `describes:` beyond `app/**` to include `lib/**`, `README.md`, `CHANGELOG.md`, `AGENTS.md`, `docs/context/*`, `docs/knowledge/*`, `docs/decisions/*`, and `docs/publish/*`, and reference `docs/design/active/workshop-companion-design-system-DESIGN.md` in `WF-4` and `WF-8`.

## Open Questions

None.
