"use client";

import { MODULE_1_HARNESS_DATA, SYLLABUS_MODULES } from "@/lib";
import { GhostedLabPreview } from "@/app/components/GhostedLabPreview";

export interface HarnessExplorerViewProps {
  readonly onBackToOverview?: () => void;
}

export function HarnessExplorerView({
  onBackToOverview,
}: HarnessExplorerViewProps) {
  const moduleMeta = SYLLABUS_MODULES[0];
  const {
    runtimeModes,
    modelProfiles,
    mcpServers,
    skillPlacementTaxonomy,
    emptyPromptAntiPatterns,
  } = MODULE_1_HARNESS_DATA;

  return (
    <GhostedLabPreview
      module={moduleMeta}
      onBackToOverview={onBackToOverview}
    >
      <div className="space-y-4">
        {/* Runtime Mode Switcher + Reasoning vs Execution Selector Wireframe */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#202124]">
                Antigravity Runtime Mode Switcher
              </h3>
              <span className="rounded bg-[#e8f0fe] px-2 py-0.5 text-[11px] font-medium text-[#1a73e8]">
                {runtimeModes.length} Surfaces
              </span>
            </div>
            <p className="mt-1 text-xs text-[#5f6368]">
              Compare terminal-native CLI execution with Antigravity 2.0
              multi-pane orchestration.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {runtimeModes.map((mode, idx) => (
                <button
                  key={mode.id}
                  type="button"
                  disabled
                  tabIndex={-1}
                  aria-disabled="true"
                  className={`rounded px-3 py-1.5 text-xs font-medium ${
                    idx === 0
                      ? "bg-[#1a73e8] text-white"
                      : "border border-[#dadce0] bg-white text-[#5f6368]"
                  }`}
                >
                  {mode.name}
                </button>
              ))}
            </div>
            <div className="mt-3 rounded-md border border-[#dadce0] bg-[#f8f9fa] p-3 text-xs text-[#5f6368]">
              {runtimeModes[0]?.executionLoop}
            </div>
          </div>

          <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#202124]">
                Reasoning vs. Mechanical Execution Selector
              </h3>
              <span className="rounded bg-[#e6f4ea] px-2 py-0.5 text-[11px] font-medium text-[#137333]">
                Model Profiles
              </span>
            </div>
            <p className="mt-1 text-xs text-[#5f6368]">
              Match deliberation depth to spec planning versus bounded code
              synthesis.
            </p>
            <div className="mt-3 space-y-2">
              {modelProfiles.map((profile) => (
                <div
                  key={profile.id}
                  className="flex items-center justify-between rounded border border-[#dadce0] bg-[#f8f9fa] px-3 py-2"
                >
                  <span className="text-xs font-medium text-[#202124]">
                    {profile.name}
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-[#5f6368]">
                    {profile.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MCP Tool Drawer + Skills Placement & Empty-Prompt Wireframe */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#202124]">
                MCP Metadata Tool Drawer
              </h3>
              <span className="rounded bg-[#e8f0fe] px-2 py-0.5 font-mono text-[11px] text-[#1a73e8]">
                returnsMetadataOnly: true
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {mcpServers.map((server) => (
                <div
                  key={server.id}
                  className="rounded-md border border-[#dadce0] bg-[#f8f9fa] p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#202124]">
                      {server.serverName}
                    </span>
                    <span className="text-[11px] text-[#5f6368]">
                      {server.transport}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#1a73e8]">
                    {server.uriPrefix}*
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#202124]">
                Skills Taxonomy &amp; Empty-Prompt Visualizer
              </h3>
              <span className="rounded bg-[#fce8e6] px-2 py-0.5 text-[11px] font-medium text-[#c5221f]">
                {emptyPromptAntiPatterns.length} Anti-Patterns
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {skillPlacementTaxonomy.map((tier) => (
                <span
                  key={tier.id}
                  className="rounded border border-[#dadce0] bg-[#f8f9fa] px-2.5 py-1 text-xs font-medium text-[#202124]"
                >
                  {tier.scopeLabel}
                </span>
              ))}
            </div>
            <div className="mt-3 rounded-md border border-[#dadce0] bg-[#f8f9fa] p-3 font-mono text-xs text-[#202124]">
              &ldquo;{emptyPromptAntiPatterns[0]?.promptText}&rdquo;
            </div>
          </div>
        </div>
      </div>
    </GhostedLabPreview>
  );
}
