---
type: schema
title: Schema — Progressive Context Workshop
authority: descriptive
status: active
describes:
  - lib/types.ts
  - lib/curriculum.ts
provenance:
  - written: charles-schiele/apply-workshop-foundation-plan
    at: 2026-12-07T15:50:00Z
    mode: create
---

# Schema — Progressive Context Workshop

This document describes the TypeScript data shapes declared in `lib/types.ts` and populated in `lib/curriculum.ts` that drive the Workshop Companion shell and the three syllabus lab views.

## One section per shape: where it is defined, and its fields as a table

### `WorkshopOverviewData` (`lib/types.ts`, exported as `WORKSHOP_OVERVIEW` in `lib/curriculum.ts`)

| Field | Type | Required | Meaning |
|---|---|---|---|
| `title` | `string` | yes | Display title of the workshop (`"Progressive Context Workshop"`) |
| `subtitle` | `string` | yes | One-line framing of the Google Antigravity + Progressive Context Architecture class |
| `summary` | `string` | yes | Overview paragraph rendered on the `WorkshopOverview` landing view |
| `totalDurationMinutes` | `number` | yes | Total classroom runtime budget in minutes (`180`) |
| `audience` | `string` | yes | Target engineering audience description |
| `readingOrder` | `readonly ReadingOrderStep[]` | yes | Ordered progressive-disclosure context tiers (`step`, `tier`, `pathPattern`, `authority`, `purpose`) |

### `SyllabusModuleMeta` (`lib/types.ts`, exported as `SYLLABUS_MODULES` in `lib/curriculum.ts`)

| Field | Type | Required | Meaning |
|---|---|---|---|
| `id` | `"harness-explorer" \| "spec-tree-canvas" \| "plan-runner-studio"` | yes | Stable client-side navigation key (`Exclude<WorkshopViewId, "overview">`) |
| `chapterNumber` | `1 \| 2 \| 3` | yes | Sequential workshop chapter index |
| `title` | `string` | yes | Curriculum chapter title |
| `viewTitle` | `string` | yes | Navigation label for the interactive view in the sidebar |
| `subtitle` | `string` | yes | Concise pedagogical focus of the chapter |
| `status` | `"ready" \| "ghosted"` | yes | Whether the interactive lab view has been implemented or renders in ghosted preview state |
| `specPath` | `string` | yes | Repository-relative path to the chapter's feature specification |
| `planPath` | `string` | yes | Repository-relative path to the chapter's implementation plan |
| `guidePath` | `string` | yes | Repository-relative path to the chapter's offline HTML handout in `docs/publish/` |
| `planMode` | `"pre-baked" \| "student-authored"` | yes | Pre-baked plan execution (Labs 1–2) vs. student-generated plan (Lab 3) |
| `timeBudgetMinutes` | `number` | yes | Allocated classroom minutes for the chapter (sums to `180` across Labs 1–3) |
| `previewSummary` | `string` | yes | Orientation copy displayed in the ghosted preview banner |
| `previewCapabilities` | `readonly string[]` | yes | Interactive capabilities unlocked once the lab is completed |

### `Module1HarnessDataset` (`lib/types.ts`, exported as `MODULE_1_HARNESS_DATA` in `lib/curriculum.ts`)

| Field | Type | Required | Meaning |
|---|---|---|---|
| `moduleId` | `"harness-explorer"` | yes | Discriminant linking the dataset to Chapter 1 |
| `runtimeModes` | `readonly HarnessRuntimeMode[]` | yes | Google Antigravity CLI vs. Antigravity 2.0 runtime surface definitions (`id`, `name`, `surface`, `executionLoop`, `bestFor`, `contextLoadingBehavior`) |
| `modelProfiles` | `readonly ModelProfile[]` | yes | Deep-reasoning vs. mechanical-execution model profiles (`id`, `name`, `role`, `latencyProfile`, `tokenBudgetStrategy`, `idealWorkshopTasks`, `antiPatternWarning`) |
| `mcpServers` | `readonly McpServerSchema[]` | yes | Metadata-only MCP server descriptors and typed tool parameter schemas (`id`, `serverName`, `transport`, `uriPrefix`, `discoveryStage`, `returnsMetadataOnly`, `tools`) |
| `skillPlacementTaxonomy` | `readonly SkillPlacementTier[]` | yes | Cloud, workspace, and repo skill placement tiers (`id`, `scopeLabel`, `locationPattern`, `portability`, `belongsHere`, `avoidHere`) |
| `emptyPromptAntiPatterns` | `readonly EmptyPromptAntiPattern[]` | yes | "First empty prompt" failure examples and progressive-context fixes (`id`, `promptText`, `failureMode`, `missingContextLayers`, `hallucinationRisk`, `progressiveContextFix`) |

### `Module2SpecTreeDataset` (`lib/types.ts`, exported as `MODULE_2_SPEC_TREE_DATA` in `lib/curriculum.ts`)

| Field | Type | Required | Meaning |
|---|---|---|---|
| `moduleId` | `"spec-tree-canvas"` | yes | Discriminant linking the dataset to Chapter 2 |
| `nodes` | `readonly SpecTreeNode[]` | yes | Spec tree hierarchy nodes across `root`, `core`, `knowledge`, `decisions`, and `specs` (`id`, `tier`, `title`, `path`, `authority`, `tokenWeightEstimate`, `responsibility`, `upstreamIds`) |
| `citations` | `readonly ProgressiveCitationLink[]` | yes | Directed progressive-citation edges eliminating duplicated rules (`id`, `fromNodeId`, `toNodeId`, `citationRule`, `eliminatedDuplication`) |
| `authoringWorkflows` | `readonly NarrativeAuthoringWorkflow[]` | yes | Storytelling, dictation, cross-domain versatility, and collaborative fallback workflows (`id`, `title`, `inputMedium`, `workflowSteps`, `whenToUse`, `resultingArtifact`) |
| `persistenceBoundaries` | `readonly PersistenceBoundaryScenario[]` | yes | In-spec local truth vs. external MCP URI decision scenarios (`id`, `scenarioTitle`, `dataShape`, `recommendedBoundary`, `uriOrPathExample`, `decisionCriteria`, `rationale`) |

### `Module3PlanRunnerDataset` (`lib/types.ts`, exported as `MODULE_3_PLAN_RUNNER_DATA` in `lib/curriculum.ts`)

| Field | Type | Required | Meaning |
|---|---|---|---|
| `moduleId` | `"plan-runner-studio"` | yes | Discriminant linking the dataset to Chapter 3 |
| `atomicSteps` | `readonly AtomicPlanStepSample[]` | yes | Step-gated plan execution samples with target files, `doneWhen`, and `diffPreview` (`stepNumber`, `title`, `state`, `targetFiles`, `doneWhen`, `diffPreview`) |
| `diffGateRules` | `readonly DiffGateRule[]` | yes | Autonomy vs. human diff-checkpoint rules (`id`, `gateName`, `autonomousAllowed`, `humanCheckpointCondition`, `blastRadiusGuardrail`) |
| `ephemeralLifecycleStages` | `readonly EphemeralCodeStage[]` | yes | Four-stage lifecycle from durable spec to deterministic build proof (`stageNumber`, `id`, `label`, `durability`, `description`) |
| `verificationChecklist` | `readonly VerificationCheckItem[]` | yes | Pre-completion verification commands (`npm run typecheck`, `npm run build`) with expected exit code `0` |
| `studentPlanPrompts` | `readonly StudentPlanPromptTemplate[]` | yes | Reusable prompt templates for generating, diff-gating, and executing a student plan in Lab 3 |

## Open Questions

None.
