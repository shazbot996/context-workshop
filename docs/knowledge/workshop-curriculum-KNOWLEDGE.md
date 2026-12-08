---
type: knowledge
title: Workshop curriculum
authority: prescriptive
status: active
format: open-knowledge-format/1.0
schemaProfile: https://open-knowledge.format/v1/schemas/dataset.json
source: manual
dataset: workshop_curriculum
entity: WorkshopCurriculum
syncedAt: 2026-12-07T15:52:00Z
describes:
  - lib/types.ts
  - lib/curriculum.ts
provenance:
  - written: charles-schiele/apply-workshop-foundation-plan
    at: 2026-12-07T15:52:00Z
    mode: create
---

# Workshop curriculum

This Open Knowledge Format (`open-knowledge-format/1.0`) specification defines the canonical, deterministic curriculum data contract implemented in `lib/types.ts` and `lib/curriculum.ts` for all three chapters of the Progressive Context Workshop. Because `authority` is `prescriptive`, repository TypeScript interfaces, deterministic exports, and interactive syllabus views must satisfy every field definition and domain invariant declared below rather than inventing inline copy tables inside downstream feature specifications.

## Open Knowledge Resource and Metadata Descriptor

| Attribute | Value | Notes |
|---|---|---|
| `format` | `open-knowledge-format/1.0` | Canonical Open Knowledge descriptor version |
| `authority` | `prescriptive` | Repository code in `lib/` must conform to this contract |
| `source` | `manual` | Curated synthetic educational dataset; zero live customer data or PII |
| `dataset` | `workshop_curriculum` | Logical dataset encompassing workshop overview, syllabus metadata, and Modules 1–3 |
| `primaryExports` | `WORKSHOP_OVERVIEW`, `SYLLABUS_MODULES`, `MODULE_1_HARNESS_DATA`, `MODULE_2_SPEC_TREE_DATA`, `MODULE_3_PLAN_RUNNER_DATA` | Exported from `lib/curriculum.ts` and re-exported by `lib/index.ts` |
| `isolationPolicy` | Metadata-only synthetic records | External enterprise catalogs are represented solely as `mcp://...` URIs |

## Schema and Field Definitions

### Shared Syllabus & Navigation Entities (`WorkshopOverviewData` & `SyllabusModuleMeta`)

| Entity / Interface | Field | Type | Nullability | Constraints & Semantics |
|---|---|---|---|---|
| `WorkshopViewId` | — | `"overview" \| "harness-explorer" \| "spec-tree-canvas" \| "plan-runner-studio"` | non-null | Exhaustive view state union in `app/page.tsx` |
| `ReadingOrderStep` | `step` | `number` | non-null | Sequential 1-based reading index (`1` through `5`) |
| `ReadingOrderStep` | `tier` | `"Root" \| "Core" \| "Knowledge" \| "Decisions" \| "Specs & Plans"` | non-null | Progressive-disclosure tier label |
| `ReadingOrderStep` | `pathPattern` | `string` | non-null | Repository glob or path loaded at this step |
| `ReadingOrderStep` | `authority` | `"prescriptive" \| "descriptive" \| "historical"` | non-null | Primary authority governing the tier |
| `ReadingOrderStep` | `purpose` | `string` | non-null | Why Google Antigravity reads this tier at this stage |
| `WorkshopOverviewData` | `title`, `subtitle`, `summary`, `audience` | `string` | non-null | Workshop framing copy for `WorkshopOverview` |
| `WorkshopOverviewData` | `totalDurationMinutes` | `number` | non-null | Fixed at `180` minutes (three-hour class runtime) |
| `WorkshopOverviewData` | `readingOrder` | `readonly ReadingOrderStep[]` | non-null | Ordered progressive-disclosure sequence |
| `SyllabusModuleMeta` | `id` | `"harness-explorer" \| "spec-tree-canvas" \| "plan-runner-studio"` | non-null | Matches view seam directory name under `app/components/` |
| `SyllabusModuleMeta` | `chapterNumber` | `1 \| 2 \| 3` | non-null | Syllabus chapter order |
| `SyllabusModuleMeta` | `title`, `viewTitle`, `subtitle`, `previewSummary` | `string` | non-null | Chapter title, sidebar tab label, subtitle, and preview orientation summary |
| `SyllabusModuleMeta` | `status` | `"ready" \| "ghosted"` | non-null | `"ghosted"` in starter state; flipped to `"ready"` when a lab completes |
| `SyllabusModuleMeta` | `specPath`, `planPath`, `guidePath` | `string` | non-null | Target `docs/specs/active/*-SPEC.md`, `docs/plans/active/*-PLAN.md`, and `docs/publish/lab-0N-PUB.html` paths |
| `SyllabusModuleMeta` | `planMode` | `"pre-baked" \| "student-authored"` | non-null | `"pre-baked"` for Chapters 1–2; `"student-authored"` for Chapter 3 |
| `SyllabusModuleMeta` | `timeBudgetMinutes` | `number` | non-null | Chapter runtime allocation (`55` + `60` + `65` = `180`) |
| `SyllabusModuleMeta` | `previewCapabilities` | `readonly string[]` | non-null | Minimum 3 interactive capabilities listed on preview cards |

### Module 1 — The Antigravity Harness & Ecosystem (`Module1HarnessDataset`)

| Entity / Interface | Field | Type | Nullability | Constraints & Semantics |
|---|---|---|---|---|
| `HarnessRuntimeMode` | `id` | `"antigravity-cli" \| "antigravity-2"` | non-null | Canonical runtime surface identifier |
| `HarnessRuntimeMode` | `name`, `surface`, `executionLoop`, `contextLoadingBehavior` | `string` | non-null | Compares terminal-first CLI orchestration with Antigravity 2.0 multi-surface IDE orchestration |
| `HarnessRuntimeMode` | `bestFor` | `readonly string[]` | non-null | Concrete engineering tasks suited to the runtime mode |
| `ModelProfile` | `id`, `name`, `tokenBudgetStrategy`, `antiPatternWarning` | `string` | non-null | Model profile metadata and misuse warning |
| `ModelProfile` | `role` | `"reasoning" \| "mechanical-execution"` | non-null | Distinguishes architectural/planning reasoning from bounded code synthesis |
| `ModelProfile` | `latencyProfile` | `"deep-deliberation" \| "low-latency"` | non-null | Expected classroom turnaround characteristic |
| `ModelProfile` | `idealWorkshopTasks` | `readonly string[]` | non-null | Tasks matched to this profile |
| `McpServerSchema` | `id`, `serverName`, `uriPrefix`, `discoveryStage` | `string` | non-null | MCP server identity and `mcp://` URI namespace |
| `McpServerSchema` | `transport` | `"stdio" \| "http-sse"` | non-null | Standard MCP transport protocol |
| `McpServerSchema` | `returnsMetadataOnly` | `boolean` | non-null | Must evaluate to `true` across all curriculum servers |
| `McpServerSchema` | `tools` | `readonly McpToolDefinition[]` | non-null | Tool `name`, `summary`, and typed `parameters` (`name`, `type`, `required`, `description`) |
| `SkillPlacementTier` | `id` | `"cloud" \| "workspace" \| "repo"` | non-null | Canonical three-tier skill placement taxonomy |
| `SkillPlacementTier` | `scopeLabel`, `locationPattern`, `portability` | `string` | non-null | Where skills live and how they travel across engineers |
| `SkillPlacementTier` | `belongsHere`, `avoidHere` | `readonly string[]` | non-null | Guidance on placing vs. excluding capabilities at each tier |
| `EmptyPromptAntiPattern` | `id`, `promptText`, `failureMode`, `progressiveContextFix` | `string` | non-null | Contrasts an ungrounded "first empty prompt" with its progressive-disclosure replacement |
| `EmptyPromptAntiPattern` | `missingContextLayers` | `readonly string[]` | non-null | Context tiers omitted by the empty prompt |
| `EmptyPromptAntiPattern` | `hallucinationRisk` | `"high" \| "critical"` | non-null | Severity of architectural drift caused by the anti-pattern |

### Module 2 — The Spec Tree & Progressive Disclosure (`Module2SpecTreeDataset`)

| Entity / Interface | Field | Type | Nullability | Constraints & Semantics |
|---|---|---|---|---|
| `SpecTreeNode` | `id`, `title`, `path`, `responsibility` | `string` | non-null | Node identity and file path in the repository tree |
| `SpecTreeNode` | `tier` | `"root" \| "core" \| "knowledge" \| "decisions" \| "specs"` | non-null | Progressive-disclosure hierarchy layer |
| `SpecTreeNode` | `authority` | `"prescriptive" \| "descriptive" \| "historical"` | non-null | Document authority contract |
| `SpecTreeNode` | `tokenWeightEstimate` | `number` | non-null | Approximate token footprint illustrating progressive context economy |
| `SpecTreeNode` | `upstreamIds` | `readonly string[]` | non-null | Parent/foundational node IDs loaded prior to this node |
| `ProgressiveCitationLink` | `id`, `fromNodeId`, `toNodeId`, `citationRule`, `eliminatedDuplication` | `string` | non-null | Directed citation showing how downstream specs reference upstream truth |
| `NarrativeAuthoringWorkflow` | `id` | `"storytelling" \| "dictation" \| "cross-domain" \| "collaborative-fallback"` | non-null | Four canonical human-to-spec authoring modes |
| `NarrativeAuthoringWorkflow` | `title`, `inputMedium`, `whenToUse`, `resultingArtifact` | `string` | non-null | Workflow metadata and target document output |
| `NarrativeAuthoringWorkflow` | `workflowSteps` | `readonly string[]` | non-null | Ordered steps transforming human intent into structured rules |
| `PersistenceBoundaryScenario` | `id`, `scenarioTitle`, `dataShape`, `uriOrPathExample`, `rationale` | `string` | non-null | Decision scenario comparing local Markdown contracts against MCP URIs |
| `PersistenceBoundaryScenario` | `recommendedBoundary` | `"in-spec-local-truth" \| "external-mcp-uri"` | non-null | Canonical persistence boundary classification |
| `PersistenceBoundaryScenario` | `decisionCriteria` | `readonly string[]` | non-null | Observable factors (cardinality, volatility, sensitivity) driving the choice |

### Module 3 — Plan-Driven Execution & The Ephemeral Code Layer (`Module3PlanRunnerDataset`)

| Entity / Interface | Field | Type | Nullability | Constraints & Semantics |
|---|---|---|---|---|
| `AtomicPlanStepSample` | `stepNumber` | `number` | non-null | 1-based execution order |
| `AtomicPlanStepSample` | `title`, `doneWhen` | `string` | non-null | Imperative step title and verifiable completion condition |
| `AtomicPlanStepSample` | `state` | `"pending" \| "in-progress" \| "diff-review" \| "verified" \| "blocked"` | non-null | Step lifecycle state for the Plan Runner visualizer |
| `AtomicPlanStepSample` | `targetFiles` | `readonly string[]` | non-null | Explicit file seam touched by the step |
| `AtomicPlanStepSample` | `diffPreview` | `StepDiffPreview` | non-null | `filePath`, `removedLines`, and `addedLines` for the side-by-side diff gate |
| `DiffGateRule` | `id`, `gateName`, `humanCheckpointCondition`, `blastRadiusGuardrail` | `string` | non-null | Defines when autonomous execution proceeds vs. pauses for human diff review |
| `DiffGateRule` | `autonomousAllowed` | `boolean` | non-null | Whether the step class may auto-advance without manual sign-off |
| `EphemeralCodeStage` | `stageNumber` | `1 \| 2 \| 3 \| 4` | non-null | Ordered stages: `durable-spec` → `atomic-plan` → `regenerable-code` → `verification-gate` |
| `EphemeralCodeStage` | `id` | `"durable-spec" \| "atomic-plan" \| "regenerable-code" \| "verification-gate"` | non-null | Stage identifier |
| `EphemeralCodeStage` | `label`, `description` | `string` | non-null | Human-readable stage explanation |
| `EphemeralCodeStage` | `durability` | `"durable-source-of-truth" \| "step-gated-contract" \| "ephemeral-artifact" \| "deterministic-proof"` | non-null | Contrasts durable specifications against regenerable source code |
| `VerificationCheckItem` | `id`, `command`, `purpose`, `failureRemediation` | `string` | non-null | Includes `npm run typecheck` and `npm run build` |
| `VerificationCheckItem` | `expectedExitCode` | `0` | non-null | Required exit status before marking any plan step complete |
| `StudentPlanPromptTemplate` | `id`, `title`, `promptTemplate`, `expectedAgentOutput` | `string` | non-null | Copyable Lab 3 prompt templates |
| `StudentPlanPromptTemplate` | `phase` | `"generate-plan" \| "diff-gate-review" \| "execute-and-verify"` | non-null | Three phases of student-authored plan execution |

## Access Patterns, Queries, and Domain Invariants

- **Synchronous Static Imports Only**: Views under `app/` access curriculum records via synchronous ESM imports from `@/lib` (`import { SYLLABUS_MODULES, MODULE_1_HARNESS_DATA } from "@/lib"`). Asynchronous `fetch()` calls, React Query wrappers, or server actions are not used.
- **Invariant K-1 (Three-Hour Runtime Budget)**: `WORKSHOP_OVERVIEW.totalDurationMinutes` equals `180`, and the sum of `SYLLABUS_MODULES.map(m => m.timeBudgetMinutes)` equals `180` (`55 + 60 + 65`).
- **Invariant K-2 (Progressive Plan Scaffolding)**: `SYLLABUS_MODULES` contains exactly three entries ordered `1, 2, 3`, where Chapters `1` and `2` declare `planMode: "pre-baked"` and Chapter `3` declares `planMode: "student-authored"`.
- **Invariant K-3 (Starter Ghosted State)**: In the foundational starter state, all three `SYLLABUS_MODULES` entries declare `status: "ghosted"`, causing the shell to display `0 / 3 Labs Built` and render `GhostedLabPreview` wireframes until each lab is implemented.
- **Invariant K-4 (Complete Module 1 Coverage)**: `MODULE_1_HARNESS_DATA` includes both runtime modes (`"antigravity-cli"` and `"antigravity-2"`), at least one `"reasoning"` and one `"mechanical-execution"` `ModelProfile`, at least two `McpServerSchema` entries where `returnsMetadataOnly === true`, all three `SkillPlacementTier` values (`"cloud"`, `"workspace"`, `"repo"`), and at least three `EmptyPromptAntiPattern` items.
- **Invariant K-5 (Referential Integrity in Module 2 Spec Graph)**: `MODULE_2_SPEC_TREE_DATA.nodes` includes at least one node in every `SpecTreeTierId` (`"root"`, `"core"`, `"knowledge"`, `"decisions"`, `"specs"`), every `upstreamIds` reference and every `ProgressiveCitationLink` (`fromNodeId`, `toNodeId`) resolves to an existing `SpecTreeNode.id`, `authoringWorkflows` covers all four workflow IDs (`"storytelling"`, `"dictation"`, `"cross-domain"`, `"collaborative-fallback"`), and `persistenceBoundaries` includes both `"in-spec-local-truth"` and `"external-mcp-uri"` scenarios.
- **Invariant K-6 (Complete Module 3 Lifecycle & Verification Gates)**: `MODULE_3_PLAN_RUNNER_DATA` includes all four `EphemeralCodeStage` stages (`1..4`), `verificationChecklist` contains exact commands `"npm run typecheck"` and `"npm run build"` with `expectedExitCode: 0`, and `studentPlanPrompts` covers all three phases (`"generate-plan"`, `"diff-gate-review"`, `"execute-and-verify"`).

## Open Questions

None.
