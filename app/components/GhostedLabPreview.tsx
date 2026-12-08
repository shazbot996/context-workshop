"use client";

import type { ReactNode } from "react";
import type { SyllabusModuleMeta } from "@/lib";

export interface GhostedLabPreviewProps {
  readonly module: SyllabusModuleMeta;
  readonly onBackToOverview?: () => void;
  readonly children: ReactNode;
}

export function GhostedLabPreview({
  module,
  onBackToOverview,
  children,
}: GhostedLabPreviewProps) {
  const isPreBaked = module.planMode === "pre-baked";

  return (
    <div className="space-y-6">
      {/* Un-dimmed Lab Orientation Banner */}
      <section
        aria-label={`Chapter ${module.chapterNumber} lab orientation`}
        className="rounded-lg border border-[#dadce0] bg-white p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#fef7e0] px-2.5 py-0.5 text-[11px] font-medium text-[#b06000]">
                Lab {module.chapterNumber} Preview — Unbuilt Seam
              </span>
              <span className="rounded bg-[#e8f0fe] px-2.5 py-0.5 text-[11px] font-medium text-[#1a73e8]">
                {module.timeBudgetMinutes} min budget
              </span>
              <span
                className={`rounded px-2.5 py-0.5 text-[11px] font-medium ${
                  isPreBaked
                    ? "bg-[#e6f4ea] text-[#137333]"
                    : "bg-[#e8f0fe] text-[#1a73e8]"
                }`}
              >
                {isPreBaked
                  ? "Pre-Baked Execution Plan"
                  : "Student-Authored Plan"}
              </span>
            </div>

            <h1 className="pt-1 text-xl font-semibold tracking-tight text-[#202124]">
              Chapter {module.chapterNumber}: {module.viewTitle}
            </h1>
            <p className="text-sm leading-relaxed text-[#5f6368]">
              {module.previewSummary}
            </p>
          </div>

          {onBackToOverview && (
            <button
              type="button"
              onClick={onBackToOverview}
              className="rounded border border-[#dadce0] bg-white px-3 py-1.5 text-xs font-medium text-[#1a73e8] transition-colors hover:bg-[#f8fafd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] focus-visible:ring-offset-1"
            >
              Back to Overview
            </button>
          )}
        </div>

        {/* Upcoming Spec, Plan, and Offline Guide File Pointers */}
        <div className="mt-5 grid grid-cols-1 gap-3 rounded-md border border-[#dadce0] bg-[#f8f9fa] p-4 md:grid-cols-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#202124]">
              <svg
                className="h-4 w-4 shrink-0 text-[#1a73e8]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
              </svg>
              <span>Target Specification</span>
            </div>
            <p className="text-xs text-[#5f6368]">Prescriptive view rules:</p>
            <code className="inline-block rounded bg-[#f1f3f4] px-1.5 py-0.5 font-mono text-xs text-[#202124]">
              {module.specPath}
            </code>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#202124]">
              <svg
                className="h-4 w-4 shrink-0 text-[#137333]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <span>
                {isPreBaked ? "Pre-Baked Plan" : "Student Plan Target"}
              </span>
            </div>
            <p className="text-xs text-[#5f6368]">
              {isPreBaked
                ? "Step-gated atomic plan to execute:"
                : "Synthesize & diff-gate from Spec:"}
            </p>
            <code className="inline-block rounded bg-[#f1f3f4] px-1.5 py-0.5 font-mono text-xs text-[#202124]">
              {module.planPath}
            </code>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#202124]">
              <svg
                className="h-4 w-4 shrink-0 text-[#5f6368]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
              </svg>
              <span>Offline HTML Handout</span>
            </div>
            <p className="text-xs text-[#5f6368]">
              Walk-through &amp; copyable prompts:
            </p>
            <code className="inline-block rounded bg-[#f1f3f4] px-1.5 py-0.5 font-mono text-xs text-[#202124]">
              {module.guidePath}
            </code>
          </div>
        </div>

        {/* Capabilities unlocked by completing this lab */}
        <div className="mt-4">
          <h2 className="text-xs font-semibold tracking-wide text-[#5f6368] uppercase">
            Interactive Capabilities Unlocked in Lab {module.chapterNumber}
          </h2>
          <ul className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2">
            {module.previewCapabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-start gap-2 text-xs text-[#5f6368]"
              >
                <span
                  className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#1a73e8]"
                  aria-hidden="true"
                />
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dimmed, Non-Interactive Wireframe Preview Surface */}
      <section
        aria-label={`${module.viewTitle} ghosted wireframe preview`}
        aria-disabled="true"
        className="space-y-3"
      >
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-medium text-[#5f6368]">
            Ghosted Wireframe Preview (Non-Interactive Starter Seam:{" "}
            <code className="rounded bg-[#f1f3f4] px-1.5 py-0.5 font-mono text-xs text-[#202124]">
              app/components/{module.id}/
            </code>
            )
          </span>
          <span className="rounded bg-[#fef7e0] px-2 py-0.5 text-[11px] font-medium text-[#b06000]">
            Locked Until Lab {module.chapterNumber} Build
          </span>
        </div>

        <div
          aria-disabled="true"
          className="pointer-events-none opacity-50 select-none"
        >
          {children}
        </div>
      </section>
    </div>
  );
}
