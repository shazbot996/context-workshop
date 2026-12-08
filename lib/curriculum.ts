import type {
  Module1HarnessDataset,
  Module2SpecTreeDataset,
  Module3PlanRunnerDataset,
  SyllabusModuleMeta,
  WorkshopOverviewData,
} from "./types";

export const WORKSHOP_OVERVIEW: WorkshopOverviewData = {
  title: "Progressive Context Workshop",
  subtitle:
    "Pairing Google Antigravity with Progressive Context Architecture & Plan-Driven Execution",
  summary:
    "A self-referential three-hour hands-on companion console. Instructors present directly from these views while participants progressively assemble the three syllabus labs locally—moving from harness mechanics and progressive-disclosure spec trees to atomic plan generation and diff-gated verification.",
  totalDurationMinutes: 180,
  audience:
    "Software engineers, customer engineers, and technical leads adopting reproducible agentic development workflows.",
  readingOrder: [
    {
      step: 1,
      tier: "Root",
      pathPattern: "AGENTS.md, README.md, CHANGELOG.md",
      authority: "prescriptive",
      purpose:
        "Establishes agent operational boundaries, reading order, and verification gates before any file edits.",
    },
    {
      step: 2,
      tier: "Core",
      pathPattern: "docs/context/* & docs/design/active/*-DESIGN.md",
      authority: "prescriptive",
      purpose:
        "Loads project scope, shared terminology, light-mode UI tokens, zero-backend constraints, and module seams.",
    },
    {
      step: 3,
      tier: "Knowledge",
      pathPattern: "docs/knowledge/workshop-curriculum-KNOWLEDGE.md",
      authority: "prescriptive",
      purpose:
        "Supplies canonical TypeScript schemas, deterministic datasets, and domain invariants across Modules 1–3.",
    },
    {
      step: 4,
      tier: "Decisions",
      pathPattern: "docs/decisions/*-ADR.md",
      authority: "historical",
      purpose:
        "Preserves settled architectural trade-offs so agents never re-introduce backends or cross-lab coupling.",
    },
    {
      step: 5,
      tier: "Specs & Plans",
      pathPattern: "docs/specs/active/*-SPEC.md → docs/plans/active/*-PLAN.md",
      authority: "prescriptive",
      purpose:
        "Focuses execution on thin feature rules and bounded, file-scoped implementation steps.",
    },
  ],
};

export const SYLLABUS_MODULES: readonly SyllabusModuleMeta[] = [
  {
    id: "harness-explorer",
    chapterNumber: 1,
    title: "The Antigravity Harness & Ecosystem",
    viewTitle: "Harness & Tooling Explorer",
    subtitle:
      "Runtime surfaces, reasoning vs. execution models, MCP metadata discovery, and skills placement.",
    status: "ghosted",
    specPath: "docs/specs/active/harness-explorer-SPEC.md",
    planPath: "docs/plans/active/harness-explorer-PLAN.md",
    guidePath: "docs/publish/lab-01-PUB.html",
    planMode: "pre-baked",
    timeBudgetMinutes: 55,
    previewSummary:
      "Lab 1 unlocks the interactive runtime mode switcher, reasoning-versus-execution model selector, metadata-only MCP tool drawer, and empty-prompt failure analyzer by executing a pre-baked atomic plan.",
    previewCapabilities: [
      "Google Antigravity CLI vs. Antigravity 2.0 runtime surface comparison",
      "Reasoning vs. mechanical execution model profile selector",
      "Metadata-only MCP server schema and tool parameter inspector",
      "Cloud vs. Workspace vs. Repo skill placement matrix & empty-prompt visualizer",
    ],
  },
  {
    id: "spec-tree-canvas",
    chapterNumber: 2,
    title: "The Spec Tree & Progressive Disclosure",
    viewTitle: "Spec Tree & Knowledge Canvas",
    subtitle:
      "Hierarchical context tiers, progressive citations, narrative authoring, and MCP URI boundaries.",
    status: "ghosted",
    specPath: "docs/specs/active/spec-tree-canvas-SPEC.md",
    planPath: "docs/plans/active/spec-tree-canvas-PLAN.md",
    guidePath: "docs/publish/lab-02-PUB.html",
    planMode: "pre-baked",
    timeBudgetMinutes: 60,
    previewSummary:
      "Lab 2 replaces this wireframe with an interactive node-based Spec Tree graph, progressive citation lineage inspector, narrative authoring workflow switcher, and live in-spec vs. MCP URI boundary resolver.",
    previewCapabilities: [
      "Interactive Root → Core → Knowledge → Decisions → Specs node graph",
      "Progressive citation highlighter showing eliminated token duplication",
      "Storytelling, dictation, cross-domain, and collaborative spec authoring flows",
      "Interactive local Knowledge contract vs. external MCP URI boundary resolver",
    ],
  },
  {
    id: "plan-runner-studio",
    chapterNumber: 3,
    title: "Plan-Driven Execution & The Ephemeral Code Layer",
    viewTitle: "Plan Runner & Diff-Gate Studio",
    subtitle:
      "Student-authored atomic plans, diff-gated autonomy, regenerable code, and deterministic build checks.",
    status: "ghosted",
    specPath: "docs/specs/active/plan-runner-studio-SPEC.md",
    planPath: "docs/plans/active/plan-runner-studio-PLAN.md",
    guidePath: "docs/publish/lab-03-PUB.html",
    planMode: "student-authored",
    timeBudgetMinutes: 65,
    previewSummary:
      "In Lab 3, you prompt Google Antigravity to synthesize your own atomic implementation plan from the thin specification, inspect its file seams at a diff gate, and build the live Plan Runner & Diff-Gate Studio.",
    previewCapabilities: [
      "Step-by-step atomic plan state machine (pending → in-progress → diff-review → verified)",
      "Side-by-side file seam diff inspector and autonomy gate evaluator",
      "Four-stage Ephemeral Code Layer lifecycle explorer",
      "Copyable student plan-generation prompts and verification loop checklist",
    ],
  },
];

export const MODULE_1_HARNESS_DATA: Module1HarnessDataset = {
  moduleId: "harness-explorer",
  runtimeModes: [
    {
      id: "antigravity-cli",
      name: "Google Antigravity CLI (agy)",
      surface: "Terminal-native agent loop alongside any editor or shell",
      executionLoop:
        "Reads AGENTS.md and progressive context files directly from disk, runs sandboxed shell verification, and streams concise diffs in terminal workflows.",
      bestFor: [
        "Executing bounded multi-step implementation plans end to end",
        "Running deterministic typecheck and build loops in local workspaces",
        "Fast keyboard-driven spec and plan iteration alongside any IDE",
      ],
      contextLoadingBehavior:
        "Loads AGENTS.md automatically at session start and traverses docs/context/*, docs/knowledge/*, and active specs on demand via targeted file reads.",
    },
    {
      id: "antigravity-2",
      name: "Google Antigravity 2.0 Workspace",
      surface: "Integrated multi-pane agentic IDE & artifact review surface",
      executionLoop:
        "Pairs interactive editor panes, structured task checklists, subagent delegation, and side-by-side diff review gates across multi-file changes.",
      bestFor: [
        "Interactive spec refinement and visual diff-gated code review",
        "Coordinating parallel research subagents with isolated context windows",
        "Inspecting rich architectural diagrams and multi-file plan progress",
      ],
      contextLoadingBehavior:
        "Indexes workspace rules and skills while scoping each subagent invocation to the exact spec and seam directory assigned in the prompt.",
    },
  ],
  modelProfiles: [
    {
      id: "reasoning-architect",
      name: "Deep Reasoning Profile (Frontier Pro / High Effort)",
      role: "reasoning",
      latencyProfile: "deep-deliberation",
      tokenBudgetStrategy:
        "Invest deliberation tokens upfront when resolving ambiguous domain invariants, decomposing specs, or designing zero-collision file seams.",
      idealWorkshopTasks: [
        "Distilling messy stakeholder notes into numbered prescriptive Spec rules",
        "Synthesizing an Atomic Execution Plan with explicit file boundaries (Lab 3)",
        "Auditing persistence boundaries and architectural trade-offs across Core & Decisions",
      ],
      antiPatternWarning:
        "Avoid spending high-latency reasoning cycles on repetitive boilerplate formatting once an atomic plan already specifies every file and interface.",
    },
    {
      id: "mechanical-executor",
      name: "Mechanical Execution Profile (Balanced / Low-Latency)",
      role: "mechanical-execution",
      latencyProfile: "low-latency",
      tokenBudgetStrategy:
        "Keep context tight by loading only Core conventions, typed lib/ contracts, and the single active Plan step for rapid compile-verified edits.",
      idealWorkshopTasks: [
        "Applying pre-baked atomic plan steps inside an isolated app/components/<view>/ seam",
        "Fixing strict TypeScript compiler diagnostics surfaced by npm run typecheck",
        "Wiring deterministic @/lib exports into Tailwind v4 UI cards and tables",
      ],
      antiPatternWarning:
        "Never ask a fast execution profile to guess missing product requirements from an ungrounded one-line prompt.",
    },
  ],
  mcpServers: [
    {
      id: "mcp-enterprise-catalog",
      serverName: "enterprise-data-catalog-mcp",
      transport: "stdio",
      uriPrefix: "mcp://catalog/datasets/",
      discoveryStage: "Spec & Knowledge authoring (schema discovery without row egress)",
      returnsMetadataOnly: true,
      tools: [
        {
          name: "describe_dataset_schema",
          summary:
            "Returns table column names, types, nullability, and partition keys without reading row payloads.",
          parameters: [
            {
              name: "datasetUri",
              type: "string",
              required: true,
              description: "Canonical MCP URI such as mcp://catalog/datasets/telemetry_events",
            },
            {
              name: "includeInvariants",
              type: "boolean",
              required: false,
              description: "Whether to include catalog-registered check constraints and tags",
            },
          ],
        },
        {
          name: "list_lineage_edges",
          summary:
            "Lists upstream and downstream schema dependencies for impact analysis.",
          parameters: [
            {
              name: "datasetUri",
              type: "string",
              required: true,
              description: "Target dataset resource URI",
            },
          ],
        },
      ],
    },
    {
      id: "mcp-architecture-registry",
      serverName: "service-contract-registry-mcp",
      transport: "http-sse",
      uriPrefix: "mcp://registry/contracts/",
      discoveryStage: "Plan seam verification & API boundary inspection",
      returnsMetadataOnly: true,
      tools: [
        {
          name: "get_interface_descriptor",
          summary:
            "Fetches versioned OpenAPI or protobuf message descriptors by contract URI.",
          parameters: [
            {
              name: "contractUri",
              type: "string",
              required: true,
              description: "Versioned contract URI under mcp://registry/contracts/",
            },
          ],
        },
      ],
    },
  ],
  skillPlacementTaxonomy: [
    {
      id: "cloud",
      scopeLabel: "Organization / Cloud Skill Tier",
      locationPattern: "Managed organization skill catalog",
      portability: "Shared across teams within an enterprise identity boundary",
      belongsHere: [
        "Enterprise security review checklists and compliance policy templates",
        "Standardized internal cloud catalog MCP connector instructions",
      ],
      avoidHere: [
        "Repository-specific folder conventions or Next.js build scripts",
        "Hardcoded paths tied to a single application's component tree",
      ],
    },
    {
      id: "workspace",
      scopeLabel: "Personal / Local Workspace Tier",
      locationPattern: "~/.gemini/antigravity-cli/skills/<skill-name>/SKILL.md",
      portability: "Local to an individual engineer's workstation across repos",
      belongsHere: [
        "Personal editor keybinding workflows and local debugging preferences",
        "Draft experimental skills being tested before team standardization",
      ],
      avoidHere: [
        "Mandatory project build gates that teammates need when cloning the repo",
        "Domain schemas or architectural constraints required for CI parity",
      ],
    },
    {
      id: "repo",
      scopeLabel: "Repository-Committed Tier",
      locationPattern: ".agents/skills/<skill-name>/SKILL.md (paired with AGENTS.md)",
      portability: "Travels automatically with git clone for every contributor",
      belongsHere: [
        "Repeatable domain-specific procedural playbooks shared by all repo authors",
        "Deterministic local check scripts using zero external network calls",
      ],
      avoidHere: [
        "Personal API keys, machine-specific absolute paths, or unportable binaries",
        "Duplicating project-wide constraints that belong directly in docs/context/",
      ],
    },
  ],
  emptyPromptAntiPatterns: [
    {
      id: "anti-pattern-vague-dashboard",
      promptText: "Build me a cool AI agent dashboard for our workshop.",
      failureMode:
        "Agent invents dark-mode neon gradients, installs unapproved icon libraries, fabricates mock auth screens, and scatters untyped state across app/page.tsx.",
      missingContextLayers: [
        "docs/context/BRIEF.md (non-goals & slide-replacing scope)",
        "docs/design/active/workshop-companion-design-system-DESIGN.md (light-mode tokens)",
        "docs/knowledge/workshop-curriculum-KNOWLEDGE.md (canonical schemas)",
      ],
      hallucinationRisk: "critical",
      progressiveContextFix:
        "Follow AGENTS.md reading order, cite DESIGN.md tokens and MODULE_1_HARNESS_DATA from @/lib, and execute docs/plans/active/harness-explorer-PLAN.md.",
    },
    {
      id: "anti-pattern-add-database",
      promptText: "Save user lab progress to a database with login.",
      failureMode:
        "Agent adds Prisma/SQLite and session auth packages, breaking zero-config offline classroom startup and violating settled architectural constraints.",
      missingContextLayers: [
        "docs/context/CONSTRAINTS.md (Zero-Backend Client Runtime)",
        "docs/decisions/0001-zero-backend-client-architecture-ADR.md",
      ],
      hallucinationRisk: "critical",
      progressiveContextFix:
        "Read CONSTRAINTS.md and ADR 0001 first; keep lab readiness state strictly client-side using typed SyllabusModuleMeta structures.",
    },
    {
      id: "anti-pattern-monolithic-rewrite",
      promptText: "Implement all three workshop modules at once.",
      failureMode:
        "Single unbounded turn edits dozens of files simultaneously, exhausts review attention, mixes concerns across views, and leaves subtle TypeScript regressions.",
      missingContextLayers: [
        "docs/decisions/0002-syllabus-ordered-progressive-specs-ADR.md",
        "Target chapter Spec and step-gated Atomic Execution Plan",
      ],
      hallucinationRisk: "high",
      progressiveContextFix:
        "Scope execution to one syllabus chapter seam (e.g., app/components/harness-explorer/) and gate each step with npm run typecheck && npm run build.",
    },
  ],
};

export const MODULE_2_SPEC_TREE_DATA: Module2SpecTreeDataset = {
  moduleId: "spec-tree-canvas",
  nodes: [
    {
      id: "node-agents",
      tier: "root",
      title: "AGENTS.md",
      path: "AGENTS.md",
      authority: "prescriptive",
      tokenWeightEstimate: 450,
      responsibility:
        "Entrypoint instructions: progressive reading order, npm verification commands, and untouched boundaries.",
      upstreamIds: [],
    },
    {
      id: "node-brief",
      tier: "core",
      title: "BRIEF.md",
      path: "docs/context/BRIEF.md",
      authority: "prescriptive",
      tokenWeightEstimate: 520,
      responsibility:
        "Defines three-hour pedagogical mission, target audience, and explicit non-goals.",
      upstreamIds: ["node-agents"],
    },
    {
      id: "node-conventions-constraints",
      tier: "core",
      title: "CONVENTIONS.md & CONSTRAINTS.md",
      path: "docs/context/{CONVENTIONS,CONSTRAINTS}.md",
      authority: "prescriptive",
      tokenWeightEstimate: 980,
      responsibility:
        "Governs strict TypeScript, progressive citations, zero-backend runtime rules, and view-scoped seams.",
      upstreamIds: ["node-brief"],
    },
    {
      id: "node-design-system",
      tier: "core",
      title: "Workshop Companion Design System",
      path: "docs/design/active/workshop-companion-design-system-DESIGN.md",
      authority: "prescriptive",
      tokenWeightEstimate: 1150,
      responsibility:
        "Single source of truth for light-mode hex tokens, unofficial branding, typography, and WCAG AA rules.",
      upstreamIds: ["node-brief"],
    },
    {
      id: "node-curriculum-knowledge",
      tier: "knowledge",
      title: "Workshop Curriculum Knowledge",
      path: "docs/knowledge/workshop-curriculum-KNOWLEDGE.md",
      authority: "prescriptive",
      tokenWeightEstimate: 1400,
      responsibility:
        "Open Knowledge Format schema definitions and domain invariants for Modules 1, 2, and 3.",
      upstreamIds: ["node-conventions-constraints"],
    },
    {
      id: "node-baseline-adrs",
      tier: "decisions",
      title: "Baseline ADRs (0001 & 0002)",
      path: "docs/decisions/000{1,2}-*-ADR.md",
      authority: "historical",
      tokenWeightEstimate: 780,
      responsibility:
        "Immutable records locking in zero-backend client execution and syllabus-ordered progressive specs.",
      upstreamIds: ["node-brief"],
    },
    {
      id: "node-lab-specs",
      tier: "specs",
      title: "Syllabus Feature Specs (Labs 1–3)",
      path: "docs/specs/active/*-SPEC.md",
      authority: "prescriptive",
      tokenWeightEstimate: 650,
      responsibility:
        "Thin, numbered behavioral rules for a single interactive view citing upstream Core, Design, and Knowledge.",
      upstreamIds: [
        "node-conventions-constraints",
        "node-design-system",
        "node-curriculum-knowledge",
        "node-baseline-adrs",
      ],
    },
  ],
  citations: [
    {
      id: "cite-design-tokens",
      fromNodeId: "node-lab-specs",
      toNodeId: "node-design-system",
      citationRule:
        "Cite DESIGN.md for light-mode surface, border, and semantic status tokens instead of restating hex tables.",
      eliminatedDuplication:
        "Saves ~600 tokens per feature spec and prevents palette drift across Labs 1–3.",
    },
    {
      id: "cite-knowledge-contracts",
      fromNodeId: "node-lab-specs",
      toNodeId: "node-curriculum-knowledge",
      citationRule:
        "Import typed Module datasets from @/lib governed by workshop-curriculum-KNOWLEDGE.md rather than embedding raw copy arrays in specs.",
      eliminatedDuplication:
        "Saves ~1,200 tokens per spec and guarantees type-checked data consistency.",
    },
    {
      id: "cite-zero-backend",
      fromNodeId: "node-lab-specs",
      toNodeId: "node-conventions-constraints",
      citationRule:
        "Inherit zero-backend, strict TypeScript, and view-directory isolation rules from Core.",
      eliminatedDuplication:
        "Prevents repeating architectural boilerplate while keeping safety guardrails mandatory.",
    },
    {
      id: "cite-syllabus-adr",
      fromNodeId: "node-lab-specs",
      toNodeId: "node-baseline-adrs",
      citationRule:
        "Respect ADR 0002 seam boundaries (pre-baked plans for Labs 1–2, student-authored plan for Lab 3).",
      eliminatedDuplication:
        "Stops agents from refactoring shared shell layout or sibling lab folders during an exercise.",
    },
  ],
  authoringWorkflows: [
    {
      id: "storytelling",
      title: "Narrative Storytelling to Structured Spec",
      inputMedium: "Free-form prose walkthrough of user goals and edge cases",
      workflowSteps: [
        "Narrate how an instructor or engineer walks through the screen during a real session",
        "Ask Google Antigravity to extract numbered prescriptive rules with explicit rationales",
        "Prune duplicated visual or schema details into citations to DESIGN.md and KNOWLEDGE.md",
      ],
      whenToUse:
        "Starting a brand-new user experience when mental flow is clearer than formal rule syntax.",
      resultingArtifact: "Thin numbered feature specification in docs/specs/active/*-SPEC.md",
    },
    {
      id: "dictation",
      title: "Voice Dictation Stream Distillation",
      inputMedium: "Raw spoken transcript captured while sketching or reviewing code",
      workflowSteps: [
        "Speak domain constraints, non-goals, and interaction priorities aloud without self-editing",
        "Prompt a reasoning model profile to separate Core constraints, Decisions, and Spec rules",
        "Review Open Questions surfaced from ambiguous spoken phrases before planning",
      ],
      whenToUse:
        "Rapidly capturing tacit domain expertise from subject-matter experts or tech leads.",
      resultingArtifact: "Aligned BRIEF.md updates, ADR candidates, and unambiguous Spec rules",
    },
    {
      id: "cross-domain",
      title: "Cross-Domain Specification Translation",
      inputMedium: "Policy, runbook, or data-governance requirements outside UI engineering",
      workflowSteps: [
        "Map domain invariants into an Open Knowledge Format contract (docs/knowledge/*-KNOWLEDGE.md)",
        "Bind external catalogs via metadata-only MCP URIs rather than copying sensitive tables",
        "Derive deterministic verification checks that prove code honors the domain contract",
      ],
      whenToUse:
        "Applying Progressive Context Architecture to data pipelines, security remediations, or platform tooling.",
      resultingArtifact: "Prescriptive Knowledge contract + testable implementation Spec",
    },
    {
      id: "collaborative-fallback",
      title: "Collaborative Interview Fallback",
      inputMedium: "High-uncertainty problem statement with unresolved design trade-offs",
      workflowSteps: [
        "Instruct the agent to interview you one decision at a time against existing Core context",
        "Record settled architectural forks as historical ADRs in docs/decisions/",
        "Lock final behavioral rules into the target Spec with zero remaining Open Questions",
      ],
      whenToUse:
        "When jumping straight to code or plan generation would force the model to guess key trade-offs.",
      resultingArtifact: "Zero-ambiguity Spec backed by an explicit historical ADR",
    },
  ],
  persistenceBoundaries: [
    {
      id: "boundary-curriculum-invariants",
      scenarioTitle: "Three-Chapter Workshop Curriculum Schemas & Invariants",
      dataShape: "18 bounded TypeScript interfaces and ~15 KB of deterministic teaching fixtures",
      recommendedBoundary: "in-spec-local-truth",
      uriOrPathExample: "docs/knowledge/workshop-curriculum-KNOWLEDGE.md → lib/curriculum.ts",
      decisionCriteria: [
        "Low cardinality and stable across git commits",
        "Zero PII, credentials, or regulated customer records",
        "Required offline for deterministic npm run typecheck and classroom builds",
      ],
      rationale:
        "Version-controlling compact prescriptive schemas directly in the repository enables instant offline builds and compile-time verification.",
    },
    {
      id: "boundary-warehouse-telemetry",
      scenarioTitle: "Enterprise Cloud Billing & Multi-Terabyte Event Warehouse",
      dataShape: "420 partitioned tables with hourly schema evolution and customer usage rows",
      recommendedBoundary: "external-mcp-uri",
      uriOrPathExample: "mcp://catalog/datasets/cloud_billing_export_v1",
      decisionCriteria: [
        "High row cardinality and frequent upstream schema changes",
        "Contains confidential tenant telemetry governed by IAM policies",
        "Agent only needs column metadata and lineage to write type-safe queries",
      ],
      rationale:
        "Referencing external catalogs via metadata-only MCP URIs keeps sensitive payloads out of git and prevents context window exhaustion.",
    },
    {
      id: "boundary-ui-design-tokens",
      scenarioTitle: "Light-Mode Palette & Accessibility Contrast Rules",
      dataShape: "12 semantic color tokens, typography scale, and WCAG AA invariants",
      recommendedBoundary: "in-spec-local-truth",
      uriOrPathExample: "docs/design/active/workshop-companion-design-system-DESIGN.md",
      decisionCriteria: [
        "Compact, prescriptive rules shared by every component in app/",
        "Changes intentionally through code-reviewed design revisions",
      ],
      rationale:
        "Keeping visual invariants in a single local Design document lets every spec cite one stable file path.",
    },
    {
      id: "boundary-org-service-contracts",
      scenarioTitle: "Cross-Team Fleet gRPC & OpenAPI Service Registry",
      dataShape: "150+ microservice protobuf descriptors owned by external platform teams",
      recommendedBoundary: "external-mcp-uri",
      uriOrPathExample: "mcp://registry/contracts/payments.ledger.v3",
      decisionCriteria: [
        "Owned and versioned outside this repository's release cadence",
        "Copying all descriptors locally creates immediate staleness",
      ],
      rationale:
        "Querying the exact versioned contract descriptor via MCP on demand avoids vendoring stale multi-team schemas.",
    },
  ],
};

export const MODULE_3_PLAN_RUNNER_DATA: Module3PlanRunnerDataset = {
  moduleId: "plan-runner-studio",
  atomicSteps: [
    {
      stepNumber: 1,
      title: "Scaffold Plan Step Timeline & State Filter Controls",
      state: "verified",
      targetFiles: [
        "app/components/plan-runner-studio/PlanStepTimeline.tsx",
      ],
      doneWhen:
        "Component renders all AtomicPlanStepSample items from MODULE_3_PLAN_RUNNER_DATA with non-color text badges and passes npm run typecheck.",
      diffPreview: {
        filePath: "app/components/plan-runner-studio/PlanStepTimeline.tsx",
        removedLines: [
          "// Placeholder wireframe list",
          "<div className=\"opacity-50\">Pending Lab 3 implementation</div>",
        ],
        addedLines: [
          "export function PlanStepTimeline({ steps, selectedStep, onSelect }: PlanStepTimelineProps) {",
          "  return <ol className=\"space-y-2\">{steps.map((step) => ( /* interactive step card */ ))}</ol>;",
          "}",
        ],
      },
    },
    {
      stepNumber: 2,
      title: "Build Side-by-Side Diff-Gate Inspector & Autonomy Matrix",
      state: "diff-review",
      targetFiles: [
        "app/components/plan-runner-studio/DiffGateInspector.tsx",
      ],
      doneWhen:
        "Selecting any plan step displays its targetFiles seam, removed/added lines, and matching DiffGateRule evaluation with keyboard-focusable controls.",
      diffPreview: {
        filePath: "app/components/plan-runner-studio/DiffGateInspector.tsx",
        removedLines: [
          "export const DiffGateInspector = () => null;",
        ],
        addedLines: [
          "export function DiffGateInspector({ step, rules }: DiffGateInspectorProps) {",
          "  return <section aria-label=\"Diff gate inspector\" className=\"rounded-lg border border-[#dadce0] bg-white p-5\">...</section>;",
          "}",
        ],
      },
    },
    {
      stepNumber: 3,
      title: "Wire Interactive PlanRunnerStudioView & Flip Module 3 Readiness",
      state: "pending",
      targetFiles: [
        "app/components/plan-runner-studio/PlanRunnerStudioView.tsx",
        "lib/curriculum.ts",
      ],
      doneWhen:
        "PlanRunnerStudioView replaces GhostedLabPreview, SYLLABUS_MODULES[2].status is set to \"ready\", and both npm run typecheck and npm run build exit 0.",
      diffPreview: {
        filePath: "app/components/plan-runner-studio/PlanRunnerStudioView.tsx",
        removedLines: [
          "return <GhostedLabPreview module={moduleMeta}>...</GhostedLabPreview>;",
        ],
        addedLines: [
          "return (",
          "  <div className=\"space-y-6\">",
          "    <PlanStepTimeline steps={MODULE_3_PLAN_RUNNER_DATA.atomicSteps} ... />",
          "    <DiffGateInspector step={activeStep} rules={MODULE_3_PLAN_RUNNER_DATA.diffGateRules} />",
          "  </div>",
          ");",
        ],
      },
    },
  ],
  diffGateRules: [
    {
      id: "gate-isolated-seam",
      gateName: "Isolated View Seam Step",
      autonomousAllowed: true,
      humanCheckpointCondition:
        "Auto-proceeds when edits stay strictly inside app/components/<active-view>/ and npm run typecheck exits 0.",
      blastRadiusGuardrail:
        "Pause immediately if git diff touches sibling lab folders or package.json.",
    },
    {
      id: "gate-shared-contract",
      gateName: "Shared Schema or Shell Mutation",
      autonomousAllowed: false,
      humanCheckpointCondition:
        "Requires explicit human diff approval whenever a step modifies lib/types.ts, app/page.tsx, or Core prescriptive docs.",
      blastRadiusGuardrail:
        "Inspect downstream impact across all three syllabus views before approving.",
    },
    {
      id: "gate-prescriptive-authority",
      gateName: "Prescriptive Spec / Constraint Alignment",
      autonomousAllowed: false,
      humanCheckpointCondition:
        "Halt and surface an explicit question if passing a build would require weakening CONSTRAINTS.md or rewriting historical ADRs.",
      blastRadiusGuardrail:
        "Prescriptive and historical documents cannot be silently edited to match broken code.",
    },
  ],
  ephemeralLifecycleStages: [
    {
      stageNumber: 1,
      id: "durable-spec",
      label: "1. Durable Spec & Context Tree",
      durability: "durable-source-of-truth",
      description:
        "Human-curated Core, Knowledge, Decisions, and thin numbered Specs hold lasting architectural intent and domain invariants.",
    },
    {
      stageNumber: 2,
      id: "atomic-plan",
      label: "2. Step-Gated Atomic Plan",
      durability: "step-gated-contract",
      description:
        "Translates spec rules into ordered steps with explicit target file seams, diff boundaries, and Done-when criteria.",
    },
    {
      stageNumber: 3,
      id: "regenerable-code",
      label: "3. Ephemeral Code Artifact",
      durability: "ephemeral-artifact",
      description:
        "TypeScript and React implementation under app/components/ can be cleanly regenerated or refactored anytime upstream specs evolve.",
    },
    {
      stageNumber: 4,
      id: "verification-gate",
      label: "4. Deterministic Verification Proof",
      durability: "deterministic-proof",
      description:
        "npm run typecheck and npm run build prove the generated code satisfies strict types and Next.js production bundling.",
    },
  ],
  verificationChecklist: [
    {
      id: "verify-typecheck",
      command: "npm run typecheck",
      purpose:
        "Runs tsc --noEmit in strict mode to verify zero type mismatches, missing imports, or implicit any usage.",
      expectedExitCode: 0,
      failureRemediation:
        "Inspect compiler file:line diagnostics and align component props with lib/types.ts interfaces.",
    },
    {
      id: "verify-build",
      command: "npm run build",
      purpose:
        "Executes next build to validate Server/Client Component boundaries, static prerendering, and Tailwind CSS v4 asset bundling.",
      expectedExitCode: 0,
      failureRemediation:
        "Ensure stateful components start with \"use client\"; and remove any invalid browser-only globals during SSR.",
    },
  ],
  studentPlanPrompts: [
    {
      id: "prompt-generate-plan",
      phase: "generate-plan",
      title: "Phase 1 — Synthesize Atomic Plan from Thin Spec",
      promptTemplate:
        "Follow the reading order in AGENTS.md, then read docs/specs/active/plan-runner-studio-SPEC.md. Do not edit app/ yet. Author an atomic implementation plan at docs/plans/active/plan-runner-studio-PLAN.md with 3–5 numbered steps, explicit Files seams restricted to app/components/plan-runner-studio/ (plus status flip in lib/curriculum.ts), and testable Done-when criteria.",
      expectedAgentOutput:
        "A structured plan file in docs/plans/active/plan-runner-studio-PLAN.md with delta table, bounded file seams, and zero edits to application code.",
    },
    {
      id: "prompt-diff-gate-review",
      phase: "diff-gate-review",
      title: "Phase 2 — Critique Seam Boundaries Before Execution",
      promptTemplate:
        "Review docs/plans/active/plan-runner-studio-PLAN.md against docs/context/CONSTRAINTS.md and docs/design/active/workshop-companion-design-system-DESIGN.md. Verify no step touches harness-explorer/ or spec-tree-canvas/, no external packages are added, and MODULE_3_PLAN_RUNNER_DATA from @/lib is used directly.",
      expectedAgentOutput:
        "Confirmation that every step stays within isolated seams and cites shared design tokens and @/lib contracts.",
    },
    {
      id: "prompt-execute-and-verify",
      phase: "execute-and-verify",
      title: "Phase 3 — Execute Plan End-to-End with Verification Gates",
      promptTemplate:
        "Execute docs/plans/active/plan-runner-studio-PLAN.md step by step. After completing the steps, run npm run typecheck and npm run build and fix any issues until both exit with code 0.",
      expectedAgentOutput:
        "Interactive Plan Runner & Diff-Gate Studio live at http://localhost:3000 with passing typecheck and production build.",
    },
  ],
};
