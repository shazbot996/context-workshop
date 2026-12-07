---
run: schiele/0010
at: 2026-12-07T13:56:35.971Z
mode: direct
agent: direct:ask
model: agy:gemini-4-carbon
target: null
template: direct/ask
prompt-sha: 87be0518f22a
template-sha: 44af0dfef32e
commit: 73caaf2
attachments: []
read:
  - AGENTS.md
  - app/page.tsx
  - docs/context/ARCH.md
  - docs/context/CONVENTIONS.md
  - docs/context/GLOSSARY.md
  - README.md
  - package.json
  - .gitignore
  - docs/context/CONSTRAINTS.md
  - .agents/skills/cr2-conformance/scripts/check.mjs
  - .cr2/config.json
outcome: success
usage:
  input: 226364
  output: 15061
  peak: 40630
  window: 2000000
cost: 0
harness:
  provider: agy
  kind: sdk
  workspace: self
  access: read
  turns: 1
  sandbox: false
  conversation: 6d2f415d-b7ca-4e3d-a036-6740de74a71f
---

### 1. How Your New Guardrails Simplify the Design

Removing CR2 and `.agents/skills/cr2-conformance` from the student experience makes the workshop dramatically cleaner, faster, and less brittle:

1. **Pure Files + IDE + Antigravity (Zero Tooling Overhead)**:
   - Right now, the seeded repository explicitly mentions CR2 or `cr2-conformance` in six places: [AGENTS.md](file:///home/schiele/projects/context-workshop/AGENTS.md#L7-L18), [page.tsx](file:///home/schiele/projects/context-workshop/app/page.tsx#L31-L125) (`CR2 Companion Console`, `CR2 Board Ready`), [README.md](file:///home/schiele/projects/context-workshop/README.md#L5-L21), [CONSTRAINTS.md](file:///home/schiele/projects/context-workshop/docs/context/CONSTRAINTS.md#L11-L15), [GLOSSARY.md](file:///home/schiele/projects/context-workshop/docs/context/GLOSSARY.md#L11-L13), and [ARCH.md](file:///home/schiele/projects/context-workshop/docs/context/ARCH.md#L10).
   - Our Foundation pass will replace all CR2 branding and skill hooks in those files with tool-agnostic **"Progressive Context Architecture"** language, leaving [AGENTS.md](file:///home/schiele/projects/context-workshop/AGENTS.md) focused strictly on context reading order plus `npm run typecheck` and `npm run build`.
2. **No `check.mjs` or `describes:` Traps for Students**:
   - Because students will not have `cr2-conformance` wired in, they never run [check.mjs](file:///home/schiele/projects/context-workshop/.agents/skills/cr2-conformance/scripts/check.mjs) and Antigravity does not waste tokens stamping `steps` or `provenance` YAML blocks during live labs.
   - *(Authoring note for you)*: While *you* curate the repository inside CR2, Carbon will still include valid frontmatter (`describes: [app/**]`, etc.) so your own CR2 board stays green. When you publish the student Git repo/branch, you simply omit `.cr2/` and `.agents/skills/`.
3. **YAML Frontmatter Becomes a Clean "Future Class" Teaching Moment**:
   - Every curated file in `Root` (except [AGENTS.md](file:///home/schiele/projects/context-workshop/AGENTS.md), which stays plain Markdown), `Core`, `Knowledge`, `Decisions`, `Specs`, `Plans`, and `Publish` keeps its YAML frontmatter (`type`, `title`, `authority`, `status`, `describes`, `parent`).
   - Antigravity reads those headers naturally as helpful context without needing any skill, and you get an effortless 2-minute sidebar in class: *"Notice how every document declares its `authority` and `parent` lineage at the top—today that guides humans and agents; in a future 'Expert Spec Automation' course, deterministic CI gates can enforce that graph automatically."*

---

### 2. Solving the Chicken-and-Egg: Building the Workshop App Syllabus-First

Having students progressively build **the exact Next.js Workshop Companion app you are presenting from on the big screen** actually *solves* the tension between teaching order and build order—because each view of the app corresponds directly to the concept you just taught:

#### How Instructor vs. Student Branches Work
- **What *you* run on the projector (`instructor` branch)**: The completed Next.js app at `localhost:3000` (built by running all 3 plans yourself ahead of time—which also battle-tests your specs!), paired with optional standalone handouts in `docs/publish/*-PUB.html`.
- **What *students* clone (`main` / starter branch)**:
  - **100% Complete Context Foundation**: `README.md`, `CHANGELOG.md`, `AGENTS.md`, `docs/context/*` (`BRIEF`, `GLOSSARY`, `CONVENTIONS`, `CONSTRAINTS`, `SCHEMA`, `ARCH`), `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` (containing the structured syllabus, tier definitions, authority rules, and scorecard items), and `docs/decisions/` ADRs.
  - **Minimal Starter App Shell**: [page.tsx](file:///home/schiele/projects/context-workshop/app/page.tsx) renders the clean Google Cloud-styled header, sidebar shell, and a minimal *"Ready for Lab 1"* empty canvas.

#### 3-Hour Pacing Budget (~18–20 Minutes Total Agent Compute)
Keeping the entire class to **3 small, progressive views** leaves generous buffer for agent runtime, IDE inspection, and live discussion:

| Time | Syllabus Concept (Presented Live from Your Finished App) | What Students Inspect & Run in IDE + Antigravity | App State After Step (`localhost:3000`) |
|---|---|---|---|
| **0:00 – 0:30** *(30m)* | **Why Root & Core Come First**: Progressive disclosure, `prescriptive` vs. `descriptive` vs. `historical` authority, and offloading data contracts to `Knowledge`. | Clone repo, `npm install && npm run dev`, tour `AGENTS.md` → `docs/context/*` → `workshop-curriculum-KNOWLEDGE.md` → `docs/decisions/*` in IDE. *(0m agent runtime)* | Minimal Workshop Starter Shell. |
| **0:30 – 1:15** *(45m)* | **Lab 1 — From Knowledge + Core to Thin Spec & Plan**: Why `01-context-pyramid-SPEC.md` needs only ~8 rules because `CONVENTIONS.md` and `KNOWLEDGE` already define UI tokens and data. | Open `01-context-pyramid-SPEC.md` and execute pre-baked `01-context-pyramid-PLAN.md` in Antigravity. *(~4–5m agent runtime)* | **View 1 Live**: Interactive **Context Pyramid & Authority Explorer** (clickable tiers, authority badges, and anti-patterns—matching Slide/Tab 1 on your screen). |
| **1:15 – 2:00** *(45m)* | **Lab 2 — Spec Lineage & Frontmatter**: How specs compose without repeating `SCHEMA.md` or `CONSTRAINTS.md` (+ brief nod to YAML frontmatter & future *Spec Automation*). | Open `02-lineage-explorer-SPEC.md` and execute pre-baked `02-lineage-explorer-PLAN.md` in Antigravity. *(~5m agent runtime)* | **View 2 Live**: **Syllabus & Spec-to-Plan Lineage Explorer** (visualizing bloated prompt vs. thin spec + plan delta table—matching Tab 2 on your screen). |
| **2:00 – 2:45** *(45m)* | **Lab 3 — Refining a Spec & Generating Your Own Plan**: Moving from *running* plans to *authoring* a thin spec + plan in Antigravity. | Open `03-readiness-scorecard-SPEC.md`, settle 1–2 open choices, ask Antigravity to generate `03-readiness-scorecard-PLAN.md` modeled on Plans 1–2, then execute it. *(~8–10m agent runtime)* | **View 3 Live**: Interactive **Context Readiness Scorecard & Prompt Starter**—their local app now matches your presenter console 100% and doubles as a Monday-morning tool. |
| **2:45 – 3:00** *(15m)* | **Wrap-Up & Leave-Behind**: How to copy this `Root` + `Core` + `Knowledge` folder layout into real customer repositories. | Final `npm run build` check & Q&A. | Complete 3-view Next.js Workshop Companion Console. |

---

### 3. Recommended Authoring Sequence for You in CR2

1. **Phase 1 (Now — Foundation Spec + Q&A)**: Run the seed prompt below to create `docs/specs/active/workshop-foundation-SPEC.md` → use CR2's **Answer / Q&A** loop to confirm the exact 3 views and tone → **Plan → Apply → Archive** (`docs/specs/archive/` and `docs/plans/archive/` double as historical examples of completed specs/plans!).
2. **Phase 2 (Student Specs & Plans)**: Author `01-...-SPEC.md`, `02-...-SPEC.md`, and `03-...-SPEC.md` in `docs/specs/active/`, generate Plans `01` and `02` in `docs/plans/active/`, and optionally generate companion handouts in `docs/publish/*-PUB.html`. Save this state as your **student starter branch**.
3. **Phase 3 (Instructor Presenter Build)**: On an **`instructor-complete` branch**, click **Apply** on Plans 1–3 so Carbon builds the finished presentation app for you to run on screen!

---

### 4. Updated Seed Prompts (Ready to Paste)

#### Option A (Recommended): Paste into CR2 `Specs → Create`
This creates the Foundation Spec first and triggers CR2's `Open Questions` Q&A refinement before Carbon writes the rest of the tree:

````markdown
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
````

---

#### Option B (Alternative): Paste into `direct:general` (with Carbon)
If you prefer launching from the `direct:general` prompt bar first so Carbon writes `docs/specs/active/workshop-foundation-SPEC.md` and puts it on your Specs column ready for CR2's `Answer` Q&A workflow:

````markdown
Do NOT overwrite the full context tree or build the application views yet. First, create a single foundational specification at `docs/specs/active/workshop-foundation-SPEC.md` (rule prefix `WF-`, `describes: [README.md, AGENTS.md, docs/context/**, app/**]`) so we can run Q&A refinement on `## Open Questions` and then derive a `PLAN` to build the baseline repository.

### Context & Guardrails to Encode in `workshop-foundation-SPEC.md`
1. **No CR2 or `cr2-conformance` for Students**: Students cloning this repo will use only their IDE, Git, Node/npm, and Google Antigravity—NOT CR2 and NOT `.agents/skills/cr2-conformance`. Prescribe scrubbing all CR2 and `cr2-conformance`/`check.mjs` references from `app/page.tsx`, `AGENTS.md`, `README.md`, and `docs/context/*` in favor of tool-agnostic "Progressive Context Architecture" terminology and standard `npm run typecheck` + `npm run build` verification.
2. **Keep Curated YAML Frontmatter**: All markdown docs (except `AGENTS.md`) keep clean YAML frontmatter (`type`, `title`, `authority`, `status`, `describes`, `parent`) as passive lineage metadata that Antigravity can read naturally without special skills.
3. **Self-Referential Workshop App (Ordered by Syllabus, Sized for 3 Hours)**: The Next.js app students progressively build IS the interactive **Progressive Context Workshop Companion** that the instructor presents from on screen. By executing 3 small, fast-running labs aligned to the syllabus, students end the 3-hour session having built the exact app presented on screen.
4. **Heavy Foundation (`Root` + `Core` + `Knowledge` + `Decisions` + Starter Shell)**: Prescribe complete `Root` and `Core` documents (`BRIEF`, `GLOSSARY`, `CONVENTIONS`, `CONSTRAINTS`, `SCHEMA`, `ARCH`), a prescriptive `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` dataset powering the syllabus views, 2 foundational ADRs in `docs/decisions/`, and a clean CR2-free starter shell in `app/page.tsx` + `lib/` + `app/components/`.
5. **Targeted `## Open Questions`**: Surface crisp questions to confirm (a) the exact 3 progressive syllabus views and which lab has students generate their own Plan vs. executing pre-baked Plans, (b) placeholder UX in `app/page.tsx` for unbuilt lab views, and (c) companion HTML handouts in `docs/publish/`.
````
