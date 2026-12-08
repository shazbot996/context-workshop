"use client";

import { MODULE_2_SPEC_TREE_DATA, SYLLABUS_MODULES } from "@/lib";
import { GhostedLabPreview } from "@/app/components/GhostedLabPreview";

export interface SpecTreeCanvasViewProps {
  readonly onBackToOverview?: () => void;
}

export function SpecTreeCanvasView({
  onBackToOverview,
}: SpecTreeCanvasViewProps) {
  const moduleMeta = SYLLABUS_MODULES[1];
  const { nodes, citations, authoringWorkflows, persistenceBoundaries } =
    MODULE_2_SPEC_TREE_DATA;

  return (
    <GhostedLabPreview
      module={moduleMeta}
      onBackToOverview={onBackToOverview}
    >
      <div className="space-y-4">
        {/* Node-Based Spec Graph Wireframe */}
        <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#202124]">
                Progressive-Disclosure Spec Tree Graph
              </h3>
              <p className="text-xs text-[#5f6368]">
                Inspect authority tiers, token footprints, and upstream citation
                edges across {nodes.length} repository nodes.
              </p>
            </div>
            <span className="rounded bg-[#e8f0fe] px-2.5 py-0.5 text-[11px] font-medium text-[#1a73e8]">
              {citations.length} Citation Links
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
            {nodes.slice(0, 4).map((node) => (
              <div
                key={node.id}
                className="rounded-md border border-[#dadce0] bg-[#f8f9fa] p-3"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-[#1a73e8] uppercase">
                    {node.tier}
                  </span>
                  <span className="font-mono text-[11px] text-[#5f6368]">
                    ~{node.tokenWeightEstimate} tok
                  </span>
                </div>
                <div className="mt-2 text-xs font-semibold text-[#202124]">
                  {node.title}
                </div>
                <div className="mt-1 font-mono text-[11px] text-[#5f6368]">
                  {node.path}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Narrative Authoring + In-Spec vs MCP URI Boundary Resolver Wireframe */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-[#202124]">
              Narrative Authoring Workflows
            </h3>
            <p className="mt-1 text-xs text-[#5f6368]">
              Transform storytelling, dictation, and cross-domain knowledge into
              crisp numbered rules.
            </p>
            <div className="mt-3 space-y-2">
              {authoringWorkflows.map((flow) => (
                <div
                  key={flow.id}
                  className="flex items-center justify-between rounded border border-[#dadce0] bg-[#f8f9fa] px-3 py-2"
                >
                  <span className="text-xs font-medium text-[#202124]">
                    {flow.title}
                  </span>
                  <span className="font-mono text-[11px] text-[#5f6368]">
                    {flow.id}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-[#202124]">
              In-Spec Truth vs. MCP URI Boundary Resolver
            </h3>
            <p className="mt-1 text-xs text-[#5f6368]">
              Evaluate cardinality, volatility, and data sensitivity across{" "}
              {persistenceBoundaries.length} scenarios.
            </p>
            <div className="mt-3 space-y-2">
              {persistenceBoundaries.slice(0, 3).map((scenario) => (
                <div
                  key={scenario.id}
                  className="rounded border border-[#dadce0] bg-[#f8f9fa] p-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#202124]">
                      {scenario.scenarioTitle}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                        scenario.recommendedBoundary === "in-spec-local-truth"
                          ? "bg-[#e6f4ea] text-[#137333]"
                          : "bg-[#e8f0fe] text-[#1a73e8]"
                      }`}
                    >
                      {scenario.recommendedBoundary}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#5f6368]">
                    {scenario.uriOrPathExample}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </GhostedLabPreview>
  );
}
