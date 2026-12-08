---
type: decision
title: Syllabus-ordered progressive specifications
authority: historical
status: active
provenance:
  - written: charles-schiele/apply-workshop-foundation-plan
    at: 2026-12-07T15:52:00Z
    mode: create
---

# ADR 0002: Syllabus-ordered progressive specifications

## Context

Software projects commonly decompose specifications horizontally by technical layer (data model spec, shared UI component library spec, routing spec, integration spec). However, in a three-hour live workshop teaching Google Antigravity + Progressive Context Architecture, horizontal layer specs force students to finish abstract plumbing before seeing any chapter's teaching concepts come alive in the UI, and create merge conflicts across shared files between exercises. We also need to transition students smoothly from observing structured plan execution to authoring and diff-gating their own implementation plan within a tight `180`-minute runtime budget.

## Decision

We organize feature specifications, implementation plans, and `app/components/` directories vertically around the three sequential workshop syllabus chapters, built atop a pre-established foundation (`workshop-foundation-SPEC.md`):

1. **Pre-established Foundation (`lib/` + starter shell)**: Shared TypeScript schemas, deterministic curriculum datasets, light-mode shell chrome, and ghosted preview slots exist before Lab 1 begins.
2. **Chapter 1 (`Harness & Tooling Explorer`, `app/components/harness-explorer/`) & Chapter 2 (`Spec Tree & Knowledge Canvas`, `app/components/spec-tree-canvas/`)**: Ship with both thin prescriptive `Specs` and pre-baked `Plans` so students first practice inspecting context lineage and executing bounded, step-gated plans in Google Antigravity.
3. **Chapter 3 (`Plan Runner & Diff-Gate Studio`, `app/components/plan-runner-studio/`)**: Ships with a thin `Spec` only, requiring students to prompt Google Antigravity to synthesize an `Atomic Execution Plan`, review its file boundaries at a diff gate, and verify compilation via `npm run typecheck` and `npm run build`.

## Alternatives

- **Horizontal Technical-Layer Specifications (Data Layer → Component Primitives → Views)**: Mirrors traditional library engineering, but delays visual payoff until late in the workshop and causes every lab to edit the same shared files.
- **Student-Authored Plans in All Three Labs**: Maximizes plan-writing practice, but risks blowing the three-hour classroom clock on Lab 1 before students have seen what a well-scoped atomic plan and diff gate look like.
- **Pre-Baked Plans in All Three Labs**: Keeps timing predictable, but graduates students without ever having prompted Google Antigravity to generate and critique a plan from a thin specification themselves.

## Consequences

- Each lab modifies an isolated component seam under `app/components/` and unlocks a complete, projector-ready interactive teaching view upon completion.
- Unbuilt syllabus tabs can be rendered cleanly as clickable ghosted previews in the starter shell, orienting students to upcoming specs and plans from minute one.
- Shared curriculum types and datasets in `lib/` must be complete and strictly typed up front in the workshop foundation so downstream labs never block on missing data contracts.

## Open Questions

None.
