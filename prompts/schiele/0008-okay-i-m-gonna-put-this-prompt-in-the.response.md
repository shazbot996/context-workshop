---
run: schiele/0008
at: 2026-12-07T13:45:39.094Z
mode: direct
agent: direct:ask
model: agy:gemini-4-carbon
target: null
template: direct/ask
prompt-sha: f48da2f8189c
template-sha: 44af0dfef32e
commit: 5b14313
attachments: []
read:
  - AGENTS.md
  - README.md
  - package.json
  - docs/context/ARCH.md
  - .agents/skills/cr2-conformance/SKILL.md
  - app/page.tsx
  - docs/context/CONVENTIONS.md
  - docs/context/GLOSSARY.md
  - .cr2/config.json
  - CHANGELOG.md
  - .cr2/session.json
  - .agents/skills/cr2-conformance/references/spec.md
  - .agents/skills/cr2-conformance/references/plan.md
  - .agents/skills/cr2-conformance/references/publication.md
  - .agents/skills/cr2-conformance/references/knowledge.md
  - .agents/skills/cr2-conformance/scripts/check.mjs
  - app/layout.tsx
  - app/globals.css
  - .agents/skills/cr2-conformance/references/decision.md
  - .agents/skills/cr2-conformance/references/brief.md
outcome: success
usage:
  input: 322061
  output: 19751
  peak: 59453
  window: 2000000
cost: 0
harness:
  provider: agy
  kind: sdk
  workspace: self
  access: read
  turns: 1
  sandbox: false
  conversation: 86ddea79-f9c6-40f3-b384-f915a39055e9
---

### 1. Assessment of the Concept: Why This Works So Well

Your core thesis—**using a heavy, crystal-clear `Root` + `Core` + `Knowledge` + `Decisions` foundation so that feature `Specs` stay thin and `Plans` become portable, deterministic execution units in Antigravity**—is an ideal structure for a 3-hour workshop.

Inspecting this repository reveals four specific mechanisms already in place that support your exact design without creating any runtime dependency on CR2 for students:

1. **Zero-CR2 Portability Is Already Wired In**:
   - [AGENTS.md](file:///home/schiele/projects/context-workshop/AGENTS.md#L7) instructs any external agent (such as Antigravity IDE or `agy`) to read [SKILL.md](file:///home/schiele/projects/context-workshop/.agents/skills/cr2-conformance/SKILL.md) before writing any file and to run [check.mjs](file:///home/schiele/projects/context-workshop/.agents/skills/cr2-conformance/scripts/check.mjs) before reporting.
   - [SKILL.md](file:///home/schiele/projects/context-workshop/.agents/skills/cr2-conformance/SKILL.md#L117-L135) explicitly teaches Antigravity how to stamp plan execution progress (`steps.completed`, `steps.current`, `steps.status`) and hand-written `provenance` directly into YAML frontmatter **without CR2 running**, and [check.mjs](file:///home/schiele/projects/context-workshop/.agents/skills/cr2-conformance/scripts/check.mjs) validates frontmatter, naming, authority, and globs using pure Node built-ins (zero network, zero model calls).
2. **`docs/publish/` Natively Supports Self-Contained HTML Workshop Experiences**:
   - Inspecting [check.mjs](file:///home/schiele/projects/context-workshop/.agents/skills/cr2-conformance/scripts/check.mjs#L252-L266) (`PK-17.2`) and [config.json](file:///home/schiele/projects/context-workshop/.cr2/config.json#L119-L126) confirms that `docs/publish/` natively accepts **both** `<slug>-PUB.md` and `<slug>-PUB.html` files. You can author and refresh self-contained interactive HTML lab guides via CR2's `publish` agent and commit them straight into `docs/publish/` for students to open locally in a browser.
3. **Adding `Knowledge` Solves the #1 Spec-Bloat Anti-Pattern**:
   - Per [knowledge.md](file:///home/schiele/projects/context-workshop/.agents/skills/cr2-conformance/references/knowledge.md#L5-L8), a `docs/knowledge/<slug>-KNOWLEDGE.md` document can be marked `authority: prescriptive` (`format: open-knowledge-format/1.0`). Putting the sample app's domain entity fields, mock dataset invariants, and scoring/filter formulas in one `KNOWLEDGE` contract means your feature specs never repeat field tables—they simply cite the knowledge contract.
4. **Front-End-Only Constraint Guarantees Room-Scale Reliability**:
   - [CONSTRAINTS.md](file:///home/schiele/projects/context-workshop/docs/context/CONSTRAINTS.md#L5-L9) locks the app to a zero-daemon Next.js 16 + React 19 + Tailwind 4 front-end console (`npm install && npm run dev`). In a 3-hour customer/CE workshop, avoiding database setup, API keys, and auth configuration saves 30–45 minutes of troubleshooting.

---

### 2. Should You Put This Into a "Recursive" Spec First?

**Yes—start with a Foundation Spec (`create` → Q&A refinement → `plan` → `apply`), with one critical lifecycle rule: _archive_ that bootstrap spec/plan before publishing the student repo.**

Here is why that resolves the "recursive spec" tension cleanly:

- **Why a Spec beats a raw `direct:general` blast right now**:
  If you feed a broad prompt straight to `direct:general`, Carbon will invent the sample domain, schema, rules, and workshop labs all at once without consulting you. Putting the initialization into a Spec first lets you use CR2's native **`Open Questions` → Q&A (`answer` / `revise`)** loop to settle the exact app theme, lab count, and boundaries before Carbon generates a deterministic `PLAN` and `apply` builds the context tree.
- **Why you must separate "Authoring the Workshop" from "What Students Build"**:
  When students clone `context-workshop`, `docs/specs/active/` and `docs/plans/active/` should contain **only clean application-level specs and unexecuted plans**—not meta-instructions about designing a curriculum.
- **The Clean Lifecycle Trick (`active/` vs. `archive/`)**:
  1. Create `docs/specs/active/context-foundation-SPEC.md` → run CR2's Q&A refinement → generate `docs/plans/active/context-foundation-PLAN.md` → run **Apply** so Carbon builds all of `Root`, `Core`, `Knowledge`, `Decisions`, and the clean starter seams in `app/` and `lib/`.
  2. Immediately **Archive** `context-foundation-SPEC.md` and `context-foundation-PLAN.md` into `docs/specs/archive/` and `docs/plans/archive/`.
  3. **Result**: `archive/` now serves as a real, working leave-behind example of a completed, stamped Spec + Plan with provenance, while `active/` stays spotless for the progressive feature Specs and Plans that students will inspect and execute in Antigravity!

---

### 3. Three Technical Guardrails We Must Account For in the Design

Inspecting the current files in `/home/schiele/projects/context-workshop` surfaced three concrete conformance details that our foundation step must solve:

1. **The `PK-17.5` `describes:` Existence Trap for Unexecuted Student Plans**:
   - In [check.mjs](file:///home/schiele/projects/context-workshop/.agents/skills/cr2-conformance/scripts/check.mjs#L369-L386), **every path or glob listed in `describes:` must match at least one file or directory that already exists on disk**, or `check.mjs` exits `1`.
   - If we pre-bake student Specs and Plans in `docs/specs/active/` and `docs/plans/active/` that students haven't executed yet, and their `describes:` list names a future file like `app/components/WorkloadDrawer.tsx` that doesn't exist at `git clone` time, `check.mjs` will fail out of the box.
   - **Solution**: Our Foundation Plan should pre-create the architectural seam folders/stub modules (`lib/types.ts`, `lib/catalog.ts`, `app/components/`) matching [ARCH.md](file:///home/schiele/projects/context-workshop/docs/context/ARCH.md), and student Specs/Plans should use existing globs (`lib/**`, `app/**`, `app/components/**`) in `describes:` while naming exact new target files inside the Plan's `Numbered steps` prose. That way `check.mjs` passes at initial clone **and** after every single student plan!
2. **Current Seeded Docs Need Frontmatter & Missing `Core` Slots**:
   - Right now, [README.md](file:///home/schiele/projects/context-workshop/README.md), [CHANGELOG.md](file:///home/schiele/projects/context-workshop/CHANGELOG.md), [ARCH.md](file:///home/schiele/projects/context-workshop/docs/context/ARCH.md), [CONSTRAINTS.md](file:///home/schiele/projects/context-workshop/docs/context/CONSTRAINTS.md), [CONVENTIONS.md](file:///home/schiele/projects/context-workshop/docs/context/CONVENTIONS.md), and [GLOSSARY.md](file:///home/schiele/projects/context-workshop/docs/context/GLOSSARY.md) lack YAML frontmatter (failing `PK-17.1`), `docs/context/BRIEF.md` and `docs/context/SCHEMA.md` do not exist yet, and [page.tsx](file:///home/schiele/projects/context-workshop/app/page.tsx#L135-L152) displays placeholder counts ("1 Sample Specification / 1 Sample Plan / 1 Initial ADR") for files that aren't there. The Foundation pass will bring the entire board to 100% conformance.
3. **Keep Every Student Plan Paired with a Thin Spec (`parent:`)**:
   - While [check.mjs](file:///home/schiele/projects/context-workshop/.agents/skills/cr2-conformance/scripts/check.mjs#L201-L208) does not hard-fail a plan without `parent`, [SKILL.md](file:///home/schiele/projects/context-workshop/.agents/skills/cr2-conformance/SKILL.md#L59) and [plan.md](file:///home/schiele/projects/context-workshop/.agents/skills/cr2-conformance/references/plan.md#L6-L12) require every Plan to declare `parent: docs/specs/active/<slug>-SPEC.md`, open with `Implements the <Title> spec (...)`, and start with a `| Spec Rule | Current Implementation | Planned Change |` delta table.
   - Keeping a strict **1 Spec → 1 Plan** pairing for each student module actually strengthens your teaching goal: students open a 12-rule Spec, see how little it needs to say because `Core` + `Knowledge` did the heavy lifting, and then execute its paired `PLAN` in Antigravity.

---

### 4. Recommended 3-Hour Workshop Architecture & Build Sequence

#### A. Keep the Sample App Tiny, Tactile, and Domain-Relevant
Building on the Google Cloud CE console shell already in [page.tsx](file:///home/schiele/projects/context-workshop/app/page.tsx), turn the sample app into a simple, visual **"Cloud Workload Readiness & FinOps Sizer"** (pure client-side state + deterministic mock catalog):
- **`Root` & `Core` (Predefined)**: `README.md`, `CHANGELOG.md`, `AGENTS.md` + `BRIEF.md`, `GLOSSARY.md`, `CONVENTIONS.md`, `CONSTRAINTS.md`, `SCHEMA.md`, `ARCH.md` (with explicit lineage rules showing what belongs in Core vs. Spec vs. Plan).
- **`Knowledge` (Predefined, 1 file)**: `docs/knowledge/workload-catalog-KNOWLEDGE.md` (`authority: prescriptive`) defining 8–10 deterministic sample cloud workloads, regions, tier multipliers, and readiness invariants.
- **`Decisions` (Predefined, 2 ADRs)**:
  - `0001-zero-backend-deterministic-console-ADR.md` (why the app uses in-memory deterministic state).
  - `0002-progressive-context-hierarchy-ADR.md` (why global invariants live in `Core`/`Knowledge` and plans are the unit of execution).
- **Progressive `Specs` & `Plans` in `active/` (What Students Walk Through in 3 Hours)**:
  1. **Module 1 (30m) — Tour the Context Pyramid**: Guided via `docs/publish/01-context-architecture-PUB.html`. Students inspect `AGENTS.md` → `Core` → `Knowledge` → `ADR` → `SKILL.md` in Antigravity and run `check.mjs`.
  2. **Module 2 (35m) — Execute Plan 1 (`catalog-explorer-SPEC` → `catalog-explorer-PLAN`)**: Pre-baked Spec + Plan. Students run Plan 1 in Antigravity to wire the typed catalog table, search/tier filters, and KPI summary cards from `workload-catalog-KNOWLEDGE.md`, watching Antigravity stamp `steps` and `provenance`.
  3. **Module 3 (40m) — Execute Plan 2 (`readiness-simulator-SPEC` → `readiness-simulator-PLAN`)**: Pre-baked Spec + Plan that depends on Plan 1. Adds an interactive workload detail/sizing drawer and readiness score calculator adhering to `CONVENTIONS.md` and `SCHEMA.md`.
  4. **Module 4 (50m) — Author & Execute Lab 3 Live (`risk-guardrails-SPEC` → Student-Generated `PLAN`)**: You provide either a draft Spec with `Open Questions` (or a prompt in the HTML lab guide) so students experience **editing/refining a thin Spec, generating a Plan in Antigravity, and executing that Plan** end-to-end.
  5. **Module 5 (25m) — Drift, Spec Amendment & Leave-Behind**: Make a 2-line prescriptive change to a Spec (with a dated revision note), update and run the delta, run `check.mjs` + `npm run build`, and review how to copy this template into real customer repos.

#### B. How _You_ Build This in CR2 (4 Clean Phases)
1. **Phase 1 (Now — Spec + Q&A)**: Create `context-foundation-SPEC.md` in CR2's **Specs** panel using the prompt below → step through CR2's **Answer / Q&A** refinement to lock your exact preferences.
2. **Phase 2 (Plan → Apply → Archive Foundation)**: Click **Plan** then **Apply** (on Neon/Carbon) to populate `Root`, `Core`, `Knowledge`, `Decisions`, and baseline seam stubs in `lib/` & `app/` so `check.mjs`, `typecheck`, and `build` all pass. Then click **Archive** on `context-foundation-SPEC` and `PLAN`.
3. **Phase 3 (Create Student Specs → Derive Plans → _Do Not Apply_)**: Create the 2–3 progressive student `SPEC`s in `docs/specs/active/`, refine them, and click **Plan** on each to generate `docs/plans/active/*-PLAN.md`—**stopping before Apply** so the code remains unbuilt for students to execute in Antigravity!
4. **Phase 4 (Publish HTML Workshop Modules)**: Use CR2's **Publish** panel (`publish` agent) to generate self-contained HTML workshop guides (`*-PUB.html`) in `docs/publish/`.

---

### 5. Seed Prompts Ready to Run

#### Option A (Recommended): Paste into CR2 `Specs → Create`
Use this in the **Specs → Create** action so CR2 creates the initial Foundation Spec and opens the **`Open Questions` Q&A refinement loop** with you before any code or context files are overwritten:

````markdown
Create an initial foundational specification (`context-foundation-SPEC.md`, rule prefix `WF-`) that defines the baseline repository context tree, architectural seams, and clean starter shell for `context-workshop`.

### Purpose & Pedagogical Goal
`context-workshop` is a portable, clone-and-run hands-on workshop repository (~3 hours total runtime) teaching engineers and Customer Engineers how to use **Google Antigravity** alongside **progressive-disclosure specification principles** and **plan-driven execution**.

Attendees will NOT run CR2 during the workshop; they will clone this Git repository, open self-contained HTML workshop guides in `docs/publish/`, inspect the pre-built `Root` + `Core` + `Knowledge` + `Decisions` hierarchy, and use Antigravity (guided by `AGENTS.md` and `.agents/skills/cr2-conformance/SKILL.md`) to walk through progressive `Specs` and execute `Plans` in series.

### What This Foundation Spec Must Prescribe (What We Know Now)
1. **Complete, Conformant `Root` and `Core` Lineage (`WF-1`..`WF-4`)**:
   - Bring all existing `Root` (`README.md`, `CHANGELOG.md`, `AGENTS.md`) and `Core` (`docs/context/BRIEF.md`, `GLOSSARY.md`, `CONVENTIONS.md`, `CONSTRAINTS.md`, `SCHEMA.md`, `ARCH.md`) documents to 100% conformance with `.cr2/config.json` section schemas and `.agents/skills/cr2-conformance/scripts/check.mjs` (`PK-17.1`..`PK-17.5`).
   - Maximize clarity and concrete rules in `Core` (UI design tokens, TypeScript strictness, component boundaries, state invariants, zero-backend rules, and progressive-disclosure lineage rules) so downstream feature specs in `docs/specs/active/` can stay thin and cite `Core` rather than repeating boilerplate.
   - Ensure `AGENTS.md` gives Antigravity crystal-clear instructions for reading the context hierarchy in order, executing `docs/plans/active/*-PLAN.md` step-by-step, stamping `steps` and `provenance` frontmatter per `cr2-conformance`, and running `node .agents/skills/cr2-conformance/scripts/check.mjs`, `npm run typecheck`, and `npm run build`.
2. **Domain Knowledge Contract (`WF-5`)**:
   - Establish at least one prescriptive Open Knowledge Format record in `docs/knowledge/` (`format: open-knowledge-format/1.0`, `authority: prescriptive`, `source: manual`) that defines the deterministic client-side dataset, field schema, and domain invariants used by the sample application so downstream feature specs reference it directly.
3. **Foundational Architectural Decision Records (`WF-6`)**:
   - Establish initial historical ADRs in `docs/decisions/` (`0001-...-ADR.md`, `0002-...-ADR.md`) recording: (a) the zero-backend, deterministic client-side Next.js console constraint for zero-friction workshop portability, and (b) the progressive-disclosure context hierarchy and plan-first execution model.
4. **Clean Starter Shell & `PK-17.5`-Safe Architectural Seams (`WF-7`..`WF-9`)**:
   - Align `app/page.tsx`, `app/layout.tsx`, and typed starter seam modules under `lib/` and `app/components/` so the cloned repository builds cleanly (`npm run typecheck && npm run build`) in a deliberately minimal "starter state" ready for progressive feature plans to build upon.
   - Ensure the starter directory/module seams documented in `docs/context/ARCH.md` (`lib/**`, `app/components/**`) exist on disk at baseline so unexecuted student specs and plans in `docs/specs/active/` and `docs/plans/active/` can reference valid `describes:` globs without triggering `PK-17.5` failures in `check.mjs`.
5. **Portability Boundary (`WF-10`)**:
   - No runtime feature, script, or workshop instruction in the repository may require CR2 to be installed or running; all student workflows execute purely via Git, Node/npm, a browser (for `http://localhost:3000` and `docs/publish/*.html`), and Antigravity.

### Surface Targeted `## Open Questions` for Refinement
Keep this specification strictly prescriptive (rules + reasons, not implementation steps), and populate `## Open Questions` with crisp, high-leverage design choices for us to resolve in Q&A refinement before generating the implementation plan—specifically covering:
1. The exact micro-application theme inside the Google Cloud CE Companion Console shell (e.g., Workload Readiness & FinOps Sizer vs. Incident Triage Console vs. AI Agent Launchpad).
2. The exact sequence and count of student exercises for the 3-hour window (e.g., 2 pre-baked Plans students execute in series + 1 thin Spec where students generate and run the Plan themselves, vs. 3 pre-baked Plans).
3. Whether the starter `app/page.tsx` should include a subtle read-only "Workshop Progress / Context Lineage" status strip or stay a pure business application UI with all workshop instructions living exclusively in `docs/publish/*-PUB.html`.
4. Which HTML publication artifacts we plan to generate in `docs/publish/` once the spec tree is in place.
````

---

#### Option B (Alternative): Paste into `direct:general` (with Carbon)
If you prefer starting from the `direct:general` run bar rather than the `Specs → Create` modal, paste this prompt—it instructs Carbon to author **only** `docs/specs/active/context-foundation-SPEC.md` with those `Open Questions` first (without prematurely inventing the code or full tree) so you can immediately click into CR2's Spec Q&A / `Answer` workflow on the board:

````markdown
We are designing `context-workshop` as a portable 3-hour hands-on workshop repository that students and customers will clone to learn **Google Antigravity** alongside **progressive-disclosure specification lineage** and **plan-driven execution** (without needing CR2 installed).

Do NOT build application features or overwrite the full context tree yet. First, create a single foundational specification at `docs/specs/active/context-foundation-SPEC.md` (following `.agents/skills/cr2-conformance/SKILL.md` and `.cr2/config.json` `spec` schema, using rule prefix `WF-` and `describes: [README.md, AGENTS.md, docs/context/**, app/**]`) so we can run CR2's `Open Questions` Q&A refinement loop and then derive a `PLAN` to build the entire `Root` + `Core` + `Knowledge` + `Decisions` + starter seam baseline.

In `docs/specs/active/context-foundation-SPEC.md`:
1. Prescribe rules (`WF-1`..`WF-10`, each with its reason) for:
   - Bringing all `Root` (`README.md`, `CHANGELOG.md`, `AGENTS.md`) and `Core` (`BRIEF.md`, `GLOSSARY.md`, `CONVENTIONS.md`, `CONSTRAINTS.md`, `SCHEMA.md`, `ARCH.md`) documents to full `cr2-conformance` compliance with rich, concrete project invariants so downstream feature specs stay thin and cite `Core`.
   - Optimizing `AGENTS.md` for Antigravity users cloning the repo (reading order, plan-first execution, YAML `steps` and `provenance` stamping per `cr2-conformance`, and verification commands).
   - Including a prescriptive Open Knowledge Format data contract in `docs/knowledge/` (`open-knowledge-format/1.0`) and initial historical ADRs in `docs/decisions/`.
   - Establishing clean starter seams (`lib/`, `app/components/`, minimal starter `app/page.tsx`) so `describes:` globs on unexecuted student specs/plans pass `PK-17.5` in `node .agents/skills/cr2-conformance/scripts/check.mjs` right after `git clone`.
   - Enforcing 100% portability (zero runtime dependency on CR2; outbound workshop guides will live as self-contained HTML publications in `docs/publish/`).
2. Populate `## Open Questions` with the key product and curriculum choices we need to lock before generating the Plan:
   - Exact sample micro-app domain inside the Google Cloud CE console shell,
   - Number and structure of progressive Specs/Plans for the 3-hour window (pre-baked plans vs. student-generated plan),
   - Pure business UI in `app/page.tsx` vs. subtle workshop milestone indicator,
   - Target HTML workshop deliverables in `docs/publish/`.
````
