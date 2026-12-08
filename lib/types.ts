export type WorkshopViewId =
  | "overview"
  | "harness-explorer"
  | "spec-tree-canvas"
  | "plan-runner-studio";

export type SyllabusViewId = Exclude<WorkshopViewId, "overview">;

export type LabReadinessStatus = "ready" | "ghosted";

export type LabPlanMode = "pre-baked" | "student-authored";

export type AuthorityTier = "prescriptive" | "descriptive" | "historical";

export type ReadingOrderTier =
  | "Root"
  | "Core"
  | "Knowledge"
  | "Decisions"
  | "Specs & Plans";

export interface ReadingOrderStep {
  readonly step: number;
  readonly tier: ReadingOrderTier;
  readonly pathPattern: string;
  readonly authority: AuthorityTier;
  readonly purpose: string;
}

export interface WorkshopOverviewData {
  readonly title: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly totalDurationMinutes: number;
  readonly audience: string;
  readonly readingOrder: readonly ReadingOrderStep[];
}

export interface SyllabusModuleMeta {
  readonly id: SyllabusViewId;
  readonly chapterNumber: 1 | 2 | 3;
  readonly title: string;
  readonly viewTitle: string;
  readonly subtitle: string;
  readonly status: LabReadinessStatus;
  readonly specPath: string;
  readonly planPath: string;
  readonly guidePath: string;
  readonly planMode: LabPlanMode;
  readonly timeBudgetMinutes: number;
  readonly previewSummary: string;
  readonly previewCapabilities: readonly string[];
}

// ============================================================================
// Module 1: The Antigravity Harness & Ecosystem
// ============================================================================

export type HarnessRuntimeId = "antigravity-cli" | "antigravity-2";

export interface HarnessRuntimeMode {
  readonly id: HarnessRuntimeId;
  readonly name: string;
  readonly surface: string;
  readonly executionLoop: string;
  readonly bestFor: readonly string[];
  readonly contextLoadingBehavior: string;
}

export type ModelRole = "reasoning" | "mechanical-execution";

export type ModelLatencyProfile = "deep-deliberation" | "low-latency";

export interface ModelProfile {
  readonly id: string;
  readonly name: string;
  readonly role: ModelRole;
  readonly latencyProfile: ModelLatencyProfile;
  readonly tokenBudgetStrategy: string;
  readonly idealWorkshopTasks: readonly string[];
  readonly antiPatternWarning: string;
}

export interface McpToolParameter {
  readonly name: string;
  readonly type: string;
  readonly required: boolean;
  readonly description: string;
}

export interface McpToolDefinition {
  readonly name: string;
  readonly summary: string;
  readonly parameters: readonly McpToolParameter[];
}

export type McpTransport = "stdio" | "http-sse";

export interface McpServerSchema {
  readonly id: string;
  readonly serverName: string;
  readonly transport: McpTransport;
  readonly uriPrefix: string;
  readonly discoveryStage: string;
  readonly returnsMetadataOnly: boolean;
  readonly tools: readonly McpToolDefinition[];
}

export type SkillPlacementTierId = "cloud" | "workspace" | "repo";

export interface SkillPlacementTier {
  readonly id: SkillPlacementTierId;
  readonly scopeLabel: string;
  readonly locationPattern: string;
  readonly portability: string;
  readonly belongsHere: readonly string[];
  readonly avoidHere: readonly string[];
}

export type HallucinationRiskLevel = "high" | "critical";

export interface EmptyPromptAntiPattern {
  readonly id: string;
  readonly promptText: string;
  readonly failureMode: string;
  readonly missingContextLayers: readonly string[];
  readonly hallucinationRisk: HallucinationRiskLevel;
  readonly progressiveContextFix: string;
}

export interface Module1HarnessDataset {
  readonly moduleId: "harness-explorer";
  readonly runtimeModes: readonly HarnessRuntimeMode[];
  readonly modelProfiles: readonly ModelProfile[];
  readonly mcpServers: readonly McpServerSchema[];
  readonly skillPlacementTaxonomy: readonly SkillPlacementTier[];
  readonly emptyPromptAntiPatterns: readonly EmptyPromptAntiPattern[];
}

// ============================================================================
// Module 2: The Spec Tree & Progressive Disclosure
// ============================================================================

export type SpecTreeTierId =
  | "root"
  | "core"
  | "knowledge"
  | "decisions"
  | "specs";

export interface SpecTreeNode {
  readonly id: string;
  readonly tier: SpecTreeTierId;
  readonly title: string;
  readonly path: string;
  readonly authority: AuthorityTier;
  readonly tokenWeightEstimate: number;
  readonly responsibility: string;
  readonly upstreamIds: readonly string[];
}

export interface ProgressiveCitationLink {
  readonly id: string;
  readonly fromNodeId: string;
  readonly toNodeId: string;
  readonly citationRule: string;
  readonly eliminatedDuplication: string;
}

export type NarrativeWorkflowId =
  | "storytelling"
  | "dictation"
  | "cross-domain"
  | "collaborative-fallback";

export interface NarrativeAuthoringWorkflow {
  readonly id: NarrativeWorkflowId;
  readonly title: string;
  readonly inputMedium: string;
  readonly workflowSteps: readonly string[];
  readonly whenToUse: string;
  readonly resultingArtifact: string;
}

export type PersistenceBoundaryKind =
  | "in-spec-local-truth"
  | "external-mcp-uri";

export interface PersistenceBoundaryScenario {
  readonly id: string;
  readonly scenarioTitle: string;
  readonly dataShape: string;
  readonly recommendedBoundary: PersistenceBoundaryKind;
  readonly uriOrPathExample: string;
  readonly decisionCriteria: readonly string[];
  readonly rationale: string;
}

export interface Module2SpecTreeDataset {
  readonly moduleId: "spec-tree-canvas";
  readonly nodes: readonly SpecTreeNode[];
  readonly citations: readonly ProgressiveCitationLink[];
  readonly authoringWorkflows: readonly NarrativeAuthoringWorkflow[];
  readonly persistenceBoundaries: readonly PersistenceBoundaryScenario[];
}

// ============================================================================
// Module 3: Plan-Driven Execution & The Ephemeral Code Layer
// ============================================================================

export type PlanStepExecutionState =
  | "pending"
  | "in-progress"
  | "diff-review"
  | "verified"
  | "blocked";

export interface StepDiffPreview {
  readonly filePath: string;
  readonly removedLines: readonly string[];
  readonly addedLines: readonly string[];
}

export interface AtomicPlanStepSample {
  readonly stepNumber: number;
  readonly title: string;
  readonly state: PlanStepExecutionState;
  readonly targetFiles: readonly string[];
  readonly doneWhen: string;
  readonly diffPreview: StepDiffPreview;
}

export interface DiffGateRule {
  readonly id: string;
  readonly gateName: string;
  readonly autonomousAllowed: boolean;
  readonly humanCheckpointCondition: string;
  readonly blastRadiusGuardrail: string;
}

export type EphemeralStageId =
  | "durable-spec"
  | "atomic-plan"
  | "regenerable-code"
  | "verification-gate";

export type EphemeralDurabilityClass =
  | "durable-source-of-truth"
  | "step-gated-contract"
  | "ephemeral-artifact"
  | "deterministic-proof";

export interface EphemeralCodeStage {
  readonly stageNumber: 1 | 2 | 3 | 4;
  readonly id: EphemeralStageId;
  readonly label: string;
  readonly durability: EphemeralDurabilityClass;
  readonly description: string;
}

export interface VerificationCheckItem {
  readonly id: string;
  readonly command: string;
  readonly purpose: string;
  readonly expectedExitCode: 0;
  readonly failureRemediation: string;
}

export type StudentPlanPhase =
  | "generate-plan"
  | "diff-gate-review"
  | "execute-and-verify";

export interface StudentPlanPromptTemplate {
  readonly id: string;
  readonly phase: StudentPlanPhase;
  readonly title: string;
  readonly promptTemplate: string;
  readonly expectedAgentOutput: string;
}

export interface Module3PlanRunnerDataset {
  readonly moduleId: "plan-runner-studio";
  readonly atomicSteps: readonly AtomicPlanStepSample[];
  readonly diffGateRules: readonly DiffGateRule[];
  readonly ephemeralLifecycleStages: readonly EphemeralCodeStage[];
  readonly verificationChecklist: readonly VerificationCheckItem[];
  readonly studentPlanPrompts: readonly StudentPlanPromptTemplate[];
}
