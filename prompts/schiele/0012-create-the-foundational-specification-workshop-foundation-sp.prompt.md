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

Create the foundational specification (`workshop-foundation-SPEC.md`, rule prefix `WF-`) that establishes the complete pre-built `Root`, `Core`, `Knowledge`, `Decisions`, and clean starter Next.js shell for `context-workshop`.

### Pedagogical Goal & Self-Referential App Concept
`context-workshop` is a portable 3-hour hands-on workshop repository teaching engineers how to pair **Google Antigravity** with **progressive-disclosure specifications** and **plan-driven execution**.

To make the class tactile and fun, **the Next.js application students progressively build during the 3-hour workshop IS the interactive Workshop Companion & Progressive Context Explorer that the instructor presents from on screen**. Students clone the starter repository (with `Root`, `Core`, `Knowledge`, `Decisions`, and progressive `Specs`/`Plans` already curated on disk, and `app/` in a clean starter shell) and execute 3 bounded labs in Antigravity—ordered to match the teaching syllabus—until their local `localhost:3000` app matches the instructor's live presentation app.

### Non-Negotiable Workshop Guardrails
1. **Zero CR2 & Zero Conformance-Skill Dependency (`WF-1`..`WF-2`)**:
   - Students will NOT use CR2 and will NOT use `.agents/skills/cr2-conformance` (`SKILL.md` or `check.mjs`).
   - Neither CR2 nor `cr2-conformance` may be required, featured, or mentioned anywhere in `app/`, `README.md`, `AGENTS.md`, `docs/context/*`, `docs/knowledge/*`, `docs/decisions/*`, or `docs/publish/*`. Scrub existing CR2 badges and copy from `app/page.tsx`, `AGENTS.md`, `README.md`, `CONSTRAINTS.md`, `GLOSSARY.md`, and `ARCH.md`, replacing them with tool-agnostic **"Progressive Context Architecture"** terminology.
2. **Curated YAML Frontmatter Kept Intact (`WF-3`)**:
   - All markdown documents (except `AGENTS.md`, which remains plain Markdown without frontmatter) retain clean, curated YAML frontmatter (`type`, `title`, `authority`, `status`, `describes`, `parent`) so they remain valid in our authoring environment and serve in class as passive lineage metadata (and a brief preview of a future "Expert Spec Automation" topic), while requiring zero custom skills or scripts for students.
3. **Rich `Root`, `Core`, `Knowledge`, and `Decisions` Foundation (`WF-4`..`WF-7`)**:
   - Define crystal-clear, concrete rules across `README.md`, `CHANGELOG.md`, `AGENTS.md`, and `docs/context/` (`BRIEF.md`, `GLOSSARY.md`, `CONVENTIONS.md`, `CONSTRAINTS.md`, `SCHEMA.md`, `ARCH.md`) covering Google Cloud-inspired Tailwind UI tokens, strict TypeScript conventions, zero-backend client-side constraints, shared interfaces, and progressive-disclosure lineage rules so downstream student `Specs` stay thin and cite `Core`.
   - Optimize `AGENTS.md` specifically for students running Antigravity in their IDE: clear context reading order (`AGENTS.md` → `Core` → `Knowledge` → `Decisions` → target `Spec` & `Plan`) and standard verification (`npm run typecheck` and `npm run build` only—no `check.mjs` or `.cr2/` references).
   - Establish a prescriptive domain data contract at `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` (`format: open-knowledge-format/1.0`, `authority: prescriptive`, `source: manual`) containing the deterministic workshop syllabus modules, context-pyramid tier definitions (`Root`, `Core`, `Knowledge`, `Decisions`, `Specs`, `Plans`), authority definitions (`prescriptive`, `descriptive`, `historical`), bloated-prompt vs. thin-spec examples, and readiness scorecard criteria that the Next.js app views will render.
   - Record initial historical ADRs in `docs/decisions/` explaining (a) the zero-backend client-side Next.js architecture for instant clone-and-run reliability, and (b) ordering progressive application specs around the teaching syllabus.
4. **Clean Starter Shell & Typed Seams (`WF-8`..`WF-9`)**:
   - Refactor `app/page.tsx` and starter seam modules (`lib/`, `app/components/`) into a clean, CR2-free **Progressive Context Workshop** shell with navigation slots ready for the 3 syllabus views, compiling cleanly via `npm run typecheck` and `npm run build` and keeping total downstream agent work small enough to fit comfortably inside a 3-hour class (including LLM runtime).

### Populate `## Open Questions` for Q&A Refinement
Keep this spec strictly prescriptive (rules + reasons) and list concise `## Open Questions` so we can lock:
1. The exact 3 syllabus-aligned views students will build across the 3-hour window (e.g., View 1: Context Pyramid & Authority Explorer → View 2: Thin Spec & Plan Lineage Comparator → View 3: Project Readiness Scorecard) and whether Labs 1–2 use pre-baked Plans while Lab 3 has students generate the Plan from a thin Spec.
2. How unloaded/future syllabus tabs should behave in the starter `app/page.tsx` shell before a student runs that lab's Plan (e.g., locked/placeholder card pointing to the next Spec/Plan vs. hidden nav item).
3. Whether we also want standalone HTML instructor/student lab guides in `docs/publish/*-PUB.html` alongside the self-building Next.js app.
