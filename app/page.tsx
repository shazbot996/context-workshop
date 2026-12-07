"use client";

import { useState } from "react";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loggedIn, setLoggedIn] = useState(true);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#f8f9fa] text-[#202124]">
      {/* Top Navigation Banner (TM-9: Application title, CR2 branding, user profile with session) */}
      <header className="flex h-12 w-full shrink-0 items-center justify-between border-b border-[#dadce0] bg-white px-4 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded hover:bg-gray-100 text-gray-600"
            aria-label="Toggle navigation"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-[#1a73e8] font-bold text-xs text-white">
              G
            </span>
            <span className="font-medium text-sm text-[#3c4043]">Google Cloud</span>
            <span className="text-[#80868b]">/</span>
            <span className="font-semibold text-sm text-[#202124]">{"context-workshop"}</span>
            <span className="ml-2 rounded bg-[#e8f0fe] px-2 py-0.5 font-medium text-[11px] text-[#1a73e8]">
              CR2 Companion Console
            </span>
          </div>
        </div>

        {/* User profile section & session indicator */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className={`inline-block h-2 w-2 rounded-full ${loggedIn ? "bg-[#34a853]" : "bg-[#ea4335]"}`} />
            <span className="text-xs text-[#5f6368]">{loggedIn ? "Active Session" : "Signed Out"}</span>
          </div>
          <div className="h-4 w-px bg-[#dadce0]" />
          <button
            onClick={() => setLoggedIn((prev) => !prev)}
            className="rounded border border-[#dadce0] px-2.5 py-1 text-xs font-medium text-[#1a73e8] hover:bg-[#f8fafd]"
          >
            {loggedIn ? "Sign Out" : "Sign In"}
          </button>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a73e8] font-medium text-xs text-white">
            CE
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Collapsible Sidebar Navigation */}
        <aside
          className={`shrink-0 border-r border-[#dadce0] bg-white transition-all duration-200 ${
            sidebarOpen ? "w-64" : "w-16"
          }`}
        >
          <div className="flex h-full flex-col justify-between py-3">
            <nav className="space-y-1 px-2">
              <a
                href="#overview"
                className="flex items-center gap-3 rounded px-3 py-2 text-sm font-medium text-[#1a73e8] bg-[#e8f0fe]"
              >
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
                </svg>
                {sidebarOpen && <span>Dashboard Overview</span>}
              </a>
              <a
                href="#specs"
                className="flex items-center gap-3 rounded px-3 py-2 text-sm font-medium text-[#5f6368] hover:bg-[#f1f3f4]"
              >
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                </svg>
                {sidebarOpen && <span>Specifications</span>}
              </a>
              <a
                href="#plans"
                className="flex items-center gap-3 rounded px-3 py-2 text-sm font-medium text-[#5f6368] hover:bg-[#f1f3f4]"
              >
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                </svg>
                {sidebarOpen && <span>Implementation Plans</span>}
              </a>
              <a
                href="#decisions"
                className="flex items-center gap-3 rounded px-3 py-2 text-sm font-medium text-[#5f6368] hover:bg-[#f1f3f4]"
              >
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                </svg>
                {sidebarOpen && <span>Decisions (ADRs)</span>}
              </a>
            </nav>

            {sidebarOpen && (
              <div className="border-t border-[#dadce0] px-4 pt-3 text-xs text-[#80868b]">
                Google Cloud Customer Engineering Companion Console
              </div>
            )}
          </div>
        </aside>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-5xl space-y-6">
            <div className="rounded-lg border border-[#dadce0] bg-white p-6 shadow-xs">
              <h1 className="text-xl font-semibold text-[#202124]">Welcome to {"context-workshop"}</h1>
              <p className="mt-1 text-sm text-[#5f6368]">
                This front-end starter console is configured with the official Google Cloud aesthetic and
                pre-loaded with a canonical CR2 specification tree.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded bg-[#e8f0fe] px-2.5 py-1 text-xs font-medium text-[#1a73e8]">Next.js</span>
                <span className="rounded bg-[#e8f0fe] px-2.5 py-1 text-xs font-medium text-[#1a73e8]">React 19</span>
                <span className="rounded bg-[#e8f0fe] px-2.5 py-1 text-xs font-medium text-[#1a73e8]">Tailwind CSS</span>
                <span className="rounded bg-[#e6f4ea] px-2.5 py-1 text-xs font-medium text-[#137333]">CR2 Board Ready</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
                <h2 className="text-sm font-semibold text-[#202124]">Canonical Specifications</h2>
                <p className="mt-1 text-xs text-[#5f6368]">
                  Prescriptive feature specifications residing under <code>docs/specs/</code>.
                </p>
                <div className="mt-3 text-xs text-[#1a73e8] font-medium">1 Sample Specification</div>
              </div>

              <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
                <h2 className="text-sm font-semibold text-[#202124]">Implementation Plans</h2>
                <p className="mt-1 text-xs text-[#5f6368]">
                  Dependency-ordered implementation steps under <code>docs/plans/</code>.
                </p>
                <div className="mt-3 text-xs text-[#1a73e8] font-medium">1 Sample Plan</div>
              </div>

              <div className="rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs">
                <h2 className="text-sm font-semibold text-[#202124]">Architecture Decisions</h2>
                <p className="mt-1 text-xs text-[#5f6368]">
                  Formal architectural decision records under <code>docs/decisions/</code>.
                </p>
                <div className="mt-3 text-xs text-[#1a73e8] font-medium">1 Initial ADR</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
