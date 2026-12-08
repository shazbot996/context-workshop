"use client";

import {
  SYLLABUS_MODULES,
  WORKSHOP_OVERVIEW,
  type SyllabusViewId,
} from "@/lib";

export interface WorkshopOverviewProps {
  readonly onSelectModule: (moduleId: SyllabusViewId) => void;
}

export function WorkshopOverview({ onSelectModule }: WorkshopOverviewProps) {
  const allocatedMinutes = SYLLABUS_MODULES.reduce(
    (sum, mod) => sum + mod.timeBudgetMinutes,
    0
  );

  return (
    <div className="space-y-6">
      {/* Primary Workshop Summary Banner */}
      <section
        aria-label="Workshop summary"
        className="rounded-lg border border-[#dadce0] bg-white p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#e8f0fe] px-2.5 py-0.5 text-xs font-medium text-[#1a73e8]">
                Slide-Replacing Companion Console
              </span>
              <span className="rounded bg-[#e6f4ea] px-2.5 py-0.5 text-xs font-medium text-[#137333]">
                Zero-Backend Local Runtime
              </span>
            </div>

            <h1 className="text-xl font-semibold tracking-tight text-[#202124]">
              {WORKSHOP_OVERVIEW.title}
            </h1>
            <p className="text-sm font-medium text-[#202124]">
              {WORKSHOP_OVERVIEW.subtitle}
            </p>
            <p className="text-sm leading-relaxed text-[#5f6368]">
              {WORKSHOP_OVERVIEW.summary}
            </p>
          </div>

          {/* Three-Hour Runtime Budget Card */}
          <div className="shrink-0 rounded-md border border-[#dadce0] bg-[#f8f9fa] px-4 py-3">
            <div className="text-[11px] font-medium text-[#5f6368] uppercase">
              Classroom Runtime Budget
            </div>
            <div className="mt-1 text-lg font-semibold text-[#202124]">
              {allocatedMinutes} min{" "}
              <span className="text-xs font-normal text-[#5f6368]">
                ({WORKSHOP_OVERVIEW.totalDurationMinutes / 60} hours)
              </span>
            </div>
            <div className="mt-1 flex flex-wrap gap-1.5 text-[11px] text-[#5f6368]">
              {SYLLABUS_MODULES.map((mod) => (
                <span
                  key={mod.id}
                  className="rounded bg-white px-1.5 py-0.5 font-mono border border-[#dadce0]"
                >
                  Ch.{mod.chapterNumber}: {mod.timeBudgetMinutes}m
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#dadce0] pt-4 text-xs text-[#5f6368]">
          <span className="font-semibold text-[#202124]">Audience:</span>
          <span>{WORKSHOP_OVERVIEW.audience}</span>
        </div>
      </section>

      {/* Progressive-Disclosure Reading Order Strip */}
      <section
        aria-label="Progressive-disclosure reading order"
        className="rounded-lg border border-[#dadce0] bg-white p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#202124]">
              Progressive-Disclosure Context Reading Order
            </h2>
            <p className="mt-0.5 text-xs text-[#5f6368]">
              How Google Antigravity loads repository truth from broad
              guardrails down to bounded task plans (defined in{" "}
              <code className="rounded bg-[#f1f3f4] px-1.5 py-0.5 font-mono text-xs text-[#202124]">
                AGENTS.md
              </code>
              ).
            </p>
          </div>
          <span className="rounded bg-[#f1f3f4] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#5f6368]">
            {WORKSHOP_OVERVIEW.readingOrder.length} Ordered Tiers
          </span>
        </div>

        <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-5">
          {WORKSHOP_OVERVIEW.readingOrder.map((item) => (
            <li
              key={item.step}
              className="flex flex-col justify-between rounded-md border border-[#dadce0] bg-[#f8f9fa] p-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-[#1a73e8]">
                    {item.step}. {item.tier}
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${
                      item.authority === "prescriptive"
                        ? "bg-[#e6f4ea] text-[#137333]"
                        : "bg-[#f1f3f4] text-[#5f6368]"
                    }`}
                  >
                    {item.authority}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#5f6368]">
                  {item.purpose}
                </p>
              </div>
              <div className="mt-3 border-t border-[#dadce0] pt-2 font-mono text-[11px] text-[#202124] break-words">
                {item.pathPattern}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Three Clickable Syllabus Chapter Cards */}
      <section aria-label="Workshop syllabus chapters" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#202124]">
            Three-Chapter Hands-On Syllabus
          </h2>
          <span className="text-xs text-[#5f6368]">
            Select any chapter to inspect its ghosted preview, spec, and plan
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {SYLLABUS_MODULES.map((mod) => {
            const isReady = mod.status === "ready";
            const isPreBaked = mod.planMode === "pre-baked";

            return (
              <div
                key={mod.id}
                className="flex flex-col justify-between rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs transition-colors duration-150 hover:border-[#1a73e8]"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#1a73e8]">
                      Chapter {mod.chapterNumber} &middot;{" "}
                      {mod.timeBudgetMinutes} min
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                        isReady
                          ? "bg-[#e6f4ea] text-[#137333]"
                          : "bg-[#fef7e0] text-[#b06000]"
                      }`}
                    >
                      {isReady ? "Ready" : "Preview"}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#202124]">
                      {mod.viewTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5f6368]">
                      {mod.subtitle}
                    </p>
                  </div>

                  <div className="space-y-1.5 rounded-md border border-[#dadce0] bg-[#f8f9fa] p-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium text-[#5f6368]">
                        Plan Mode:
                      </span>
                      <span
                        className={`font-medium ${
                          isPreBaked ? "text-[#137333]" : "text-[#1a73e8]"
                        }`}
                      >
                        {isPreBaked ? "Pre-Baked Plan" : "Student-Authored"}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-[#202124] break-all">
                      {mod.specPath}
                    </div>
                    <div className="font-mono text-[11px] text-[#5f6368] break-all">
                      {mod.planPath}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectModule(mod.id)}
                    className="w-full rounded bg-[#1a73e8] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1557b0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] focus-visible:ring-offset-1"
                  >
                    {isReady
                      ? `Open ${mod.viewTitle}`
                      : `Inspect Lab ${mod.chapterNumber} Preview`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
