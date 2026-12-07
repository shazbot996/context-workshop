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

I worked with an external agent to refine a three step syllabus - here is the result I want to capture in this spec from the start:

# Intent: Revise Workshop Foundation Spec to Ground Syllabus in Google Antigravity and Narrative Spec Trees

Please revise `docs/specs/active/workshop-foundation-SPEC.md` to restructure the workshop curriculum from a dry document-taxonomy inspection tool into an interactive, product-grounded companion application that teaches Google Antigravity as the execution harness and Spec-Driven Development as progressive narrative.

---

### Context & Motivation

The initial draft of the foundation spec locked the three student labs into compliance-style tooling views:
1. *Context Pyramid & Authority Explorer*
2. *Thin Spec & Plan Lineage Comparator*
3. *Project Readiness Scorecard*

This structure feels academic and disconnected from real engineering workflows. It introduces taxonomy and authority tags before explaining the harness that reads them, and it misses the goal of turning the companion app into a visual, interactive replacement for static slideware.

We are pivoting the 3-chapter syllabus to:
1. **Chapter 1: The Antigravity Harness & Ecosystem** — Understanding the execution engine before writing the narrative. CLI vs. 2.0, model selection for reasoning vs. mechanical execution, tools and Model Context Protocol (MCP) servers, skills placement (cloud vs. workspace vs. repo), and solving the "first empty prompt" problem.
2. **Chapter 2: The Spec Tree & Progressive Disclosure** — Structuring human intent into durable context. Storytelling, dictation, cross-domain versatility, the collaborative spec fallback, the data persistence boundary (in-spec local truth vs. metadata URIs discovered via MCP), and progressive disclosure hierarchy.
3. **Chapter 3: Plan-Driven Execution & The Ephemeral Code Layer** — Closing the loop with autonomous execution. Plans as atomic contracts, diff-gated autonomy, verification loops (`npm run typecheck`, `npm run build`), treating code as disposable/ephemeral, and student-generated plan authoring.

---

### Specific Directives for the Revision

1. **Update Preamble & Purpose**:
   - Reframe the companion application from an abstract "Progressive Context Explorer" to an interactive, slide-replacing presentation medium and hands-on lab environment that demonstrates Google Antigravity paired with progressive-disclosure spec trees.

2. **Revise Rule WF-6 (Prescriptive Workshop Curriculum Knowledge Contract)**:
   - Update `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` domain invariants to support the new 3-module curriculum data:
     - **Module 1 Data:** Antigravity runtime modes (CLI, 2.0), model profiles, MCP server schemas, tool discovery, skills taxonomy, and empty-prompt anti-patterns.
     - **Module 2 Data:** Spec tree node hierarchy (`Root` → `Core` → `Knowledge` → `Specs`), boundary decision criteria (in-spec vs. URI), and progressive citation links.
     - **Module 3 Data:** Plan execution states, diff gating rules, disposable code lifecycle, and verification checklists.

3. **Revise Rule WF-8 (Self-Referential Workshop Companion Starter Shell and Syllabus Navigation)**:
   - Replace the three legacy view names and slots with:
     - **View 1:** `Harness & Tooling Explorer` (interactive Antigravity runtime, MCP tool drawer, model selector, empty-prompt visualizer).
     - **View 2:** `Spec Tree & Knowledge Canvas` (interactive node-based spec graph, citation visualizer, and live URI resolver).
     - **View 3:** `Plan Runner & Diff-Gate Studio` (step-by-step plan execution visualizer, side-by-side diff inspector, and live compilation check).

4. **Revise Rule WF-9 (Typed Seams and Component Boundaries)**:
   - Align the component directories under `app/components/` and shared data types under `lib/` to cleanly bound these three new views within the 3-hour workshop execution budget.

5. **Update Open Questions & Changes Needed Elsewhere**:
   - Update the first Open Question to formally adopt this 3-chapter progression: Labs 1 & 2 run pre-baked plans to scaffold the Harness Explorer and Spec Canvas; Lab 3 has students prompt Antigravity to generate and execute the plan for the Diff-Gate Studio.
   - Update `docs/context/GLOSSARY.md`, `CONVENTIONS.md`, `ARCH.md`, and `README.md` references to reflect the new view names and curriculum concepts.

Maintain strict adherence to the existing `WF-` rule numbering, the Google Cloud light-theme token palette, strict TypeScript conventions, and the zero-CR2 / tool-agnostic portability constraint (`WF-1`, `WF-2`).
