"use client";

import { useState, type ReactNode } from "react";
import {
  SYLLABUS_MODULES,
  type SyllabusViewId,
  type WorkshopViewId,
} from "@/lib";
import { WorkshopOverview } from "@/app/components/WorkshopOverview";
import { HarnessExplorerView } from "@/app/components/harness-explorer/HarnessExplorerView";
import { SpecTreeCanvasView } from "@/app/components/spec-tree-canvas/SpecTreeCanvasView";
import { PlanRunnerStudioView } from "@/app/components/plan-runner-studio/PlanRunnerStudioView";

function renderSyllabusIcon(viewId: SyllabusViewId): ReactNode {
  switch (viewId) {
    case "harness-explorer":
      return (
        <svg
          className="h-5 w-5 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10zm-9-2h7v-2h-7v2zm-3.5-1.5L10.09 12 7.5 9.41 6.09 10.82 7.27 12l-1.18 1.18 1.41 1.32z" />
        </svg>
      );
    case "spec-tree-canvas":
      return (
        <svg
          className="h-5 w-5 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3h7zM7 9H4V5h3v4zm10 6h3v4h-3v-4zm0-10h3v4h-3V5z" />
        </svg>
      );
    case "plan-runner-studio":
      return (
        <svg
          className="h-5 w-5 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
        </svg>
      );
  }
}

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [activeView, setActiveView] = useState<WorkshopViewId>("overview");

  const readyCount = SYLLABUS_MODULES.filter(
    (mod) => mod.status === "ready"
  ).length;
  const totalLabs = SYLLABUS_MODULES.length;

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#f8f9fa] text-[#202124]">
      {/* Top Header Bar */}
      <header className="flex h-12 w-full shrink-0 items-center justify-between border-b border-[#dadce0] bg-white px-4 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={sidebarOpen}
            className="flex h-8 w-8 items-center justify-center rounded text-[#5f6368] transition-colors hover:bg-[#f1f3f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] focus-visible:ring-offset-1"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {/* Neutral Progressive Context Layer SVG Mark */}
            <span
              className="flex h-6 w-6 items-center justify-center rounded bg-[#e8f0fe] text-[#1a73e8]"
              aria-hidden="true"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M11.99 18.54l-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z" />
              </svg>
            </span>

            <span className="text-sm font-semibold text-[#202124]">
              Progressive Context Workshop
            </span>

            <span className="rounded bg-[#f1f3f4] px-2 py-0.5 text-[11px] font-medium text-[#5f6368]">
              Unofficial Workshop
            </span>
          </div>
        </div>

        {/* Non-Auth Lab Readiness Indicator */}
        <div className="flex items-center gap-2">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              readyCount === totalLabs ? "bg-[#34a853]" : "bg-[#f9ab00]"
            }`}
            aria-hidden="true"
          />
          <span
            className={`rounded px-2.5 py-0.5 text-[11px] font-medium ${
              readyCount === totalLabs
                ? "bg-[#e6f4ea] text-[#137333]"
                : "bg-[#fef7e0] text-[#b06000]"
            }`}
          >
            {readyCount} / {totalLabs} Labs Built
          </span>
        </div>
      </header>

      {/* Main Workspace Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Collapsible Left Sidebar */}
        <aside
          aria-label="Workshop navigation"
          className={`shrink-0 border-r border-[#dadce0] bg-white transition-all duration-200 ${
            sidebarOpen ? "w-64" : "w-16"
          }`}
        >
          <div className="flex h-full flex-col justify-between py-3">
            <nav aria-label="Syllabus views" className="space-y-1 px-2">
              <button
                type="button"
                onClick={() => setActiveView("overview")}
                aria-current={activeView === "overview" ? "page" : undefined}
                title="Workshop Overview"
                className={`flex w-full items-center gap-3 rounded px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] focus-visible:ring-offset-1 ${
                  activeView === "overview"
                    ? "bg-[#e8f0fe] text-[#1a73e8]"
                    : "text-[#5f6368] hover:bg-[#f1f3f4]"
                }`}
              >
                <svg
                  className="h-5 w-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
                </svg>
                {sidebarOpen && (
                  <span className="truncate">Workshop Overview</span>
                )}
              </button>

              {sidebarOpen && (
                <div className="px-3 pt-3 pb-1 text-[11px] font-semibold tracking-wide text-[#80868b] uppercase">
                  Syllabus Labs
                </div>
              )}

              {SYLLABUS_MODULES.map((mod) => {
                const isSelected = activeView === mod.id;
                const isReady = mod.status === "ready";

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveView(mod.id)}
                    aria-current={isSelected ? "page" : undefined}
                    title={`Chapter ${mod.chapterNumber}: ${mod.viewTitle} (${
                      isReady ? "Ready" : "Preview"
                    })`}
                    className={`flex w-full items-center justify-between gap-2 rounded px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] focus-visible:ring-offset-1 ${
                      isSelected
                        ? "bg-[#e8f0fe] text-[#1a73e8]"
                        : "text-[#5f6368] hover:bg-[#f1f3f4]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      {renderSyllabusIcon(mod.id)}
                      {sidebarOpen && (
                        <span className="truncate">{mod.viewTitle}</span>
                      )}
                    </span>

                    {sidebarOpen && (
                      <span
                        className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-medium ${
                          isReady
                            ? "bg-[#e6f4ea] text-[#137333]"
                            : "bg-[#fef7e0] text-[#b06000]"
                        }`}
                      >
                        {isReady ? "Ready" : "Preview"}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {sidebarOpen ? (
              <div className="border-t border-[#dadce0] px-4 pt-3 text-xs leading-relaxed text-[#80868b]">
                Open-source training companion. Unofficial resource; not
                affiliated with official cloud product consoles.
              </div>
            ) : (
              <div
                className="border-t border-[#dadce0] pt-3 text-center font-mono text-[11px] text-[#80868b]"
                title="Open-source training companion"
              >
                OSS
              </div>
            )}
          </div>
        </aside>

        {/* Scrollable Main Content Column */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-5xl space-y-6">
            {activeView === "overview" && (
              <WorkshopOverview
                onSelectModule={(moduleId) => setActiveView(moduleId)}
              />
            )}
            {activeView === "harness-explorer" && (
              <HarnessExplorerView
                onBackToOverview={() => setActiveView("overview")}
              />
            )}
            {activeView === "spec-tree-canvas" && (
              <SpecTreeCanvasView
                onBackToOverview={() => setActiveView("overview")}
              />
            )}
            {activeView === "plan-runner-studio" && (
              <PlanRunnerStudioView
                onBackToOverview={() => setActiveView("overview")}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
