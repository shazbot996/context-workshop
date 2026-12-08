"use client";

import { MODULE_3_PLAN_RUNNER_DATA, SYLLABUS_MODULES } from "@/lib";
import { GhostedLabPreview } from "@/app/components/GhostedLabPreview";

export interface PlanRunnerStudioViewProps {
  readonly onBackToOverview?: () => void;
}

export function PlanRunnerStudioView({
  onBackToOverview,
}: PlanRunnerStudioViewProps) {
  const moduleMeta = SYLLABUS_MODULES[2];
  const {
    atomicSteps,
    diffGateRules,
    ephemeralLifecycleStages,
    verificationChecklist,
  } = MODULE_3_PLAN_RUNNER_DATA;

  return (
    <GhostedLabPreview
      module={moduleMeta}
      onBackToOverview={onBackToOverview}
    >
      <div className="space-y-4">
        {/* Ephemeral Code Lifecycle Strip Wireframe */}
        <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
          <h3 className="text-sm font-semibold text-[#202124]">
            Ephemeral Code Layer Lifecycle
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-4">
            {ephemeralLifecycleStages.map((stage) => (
              <div
                key={stage.id}
                className="rounded-md border border-[#dadce0] bg-[#f8f9fa] p-3"
              >
                <div className="text-xs font-semibold text-[#202124]">
                  {stage.label}
                </div>
                <div className="mt-1 font-mono text-[11px] text-[#1a73e8]">
                  {stage.durability}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Atomic Plan Steps + Side-by-Side Diff Inspector Wireframe */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#202124]">
                Atomic Plan Step Visualizer
              </h3>
              <span className="rounded bg-[#e8f0fe] px-2 py-0.5 text-[11px] font-medium text-[#1a73e8]">
                {atomicSteps.length} Steps
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {atomicSteps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="flex items-center justify-between rounded border border-[#dadce0] bg-[#f8f9fa] px-3 py-2"
                >
                  <span className="text-xs font-medium text-[#202124]">
                    Step {step.stepNumber}: {step.title}
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-[#5f6368]">
                    {step.state}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#202124]">
                Side-by-Side Diff Gate &amp; Verification Check
              </h3>
              <span className="rounded bg-[#e6f4ea] px-2 py-0.5 text-[11px] font-medium text-[#137333]">
                {diffGateRules.length} Gate Rules
              </span>
            </div>
            <div className="mt-3 rounded-md border border-[#dadce0] bg-[#f8f9fa] p-3 font-mono text-xs text-[#202124]">
              <div className="text-[11px] text-[#5f6368]">
                {atomicSteps[0]?.diffPreview.filePath}
              </div>
              <div className="mt-1 text-[#c5221f]">
                - {atomicSteps[0]?.diffPreview.removedLines[0]}
              </div>
              <div className="text-[#137333]">
                + {atomicSteps[0]?.diffPreview.addedLines[0]}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {verificationChecklist.map((check) => (
                <span
                  key={check.id}
                  className="rounded border border-[#dadce0] bg-[#f8f9fa] px-2.5 py-1 font-mono text-xs text-[#202124]"
                >
                  {check.command} → exit {check.expectedExitCode}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </GhostedLabPreview>
  );
}
