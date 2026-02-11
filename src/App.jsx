import { useState, useEffect, useRef, useCallback } from "react";

const PHASES = [
  {
    id: 1,
    name: "Origination & Pipeline",
    shortName: "Origination",
    weeks: "Wk 1–12",
    color: "#0A84FF",
    icon: "◈",
    tasks: [
      { id: "1a", name: "Deal Sourcing & Screening", week: "1–4", description: "Source deals via brokers, direct borrower outreach, repeat sponsors. Screen against securitization eligibility." },
      { id: "1b", name: "Issue Term Sheets", week: "1–4", description: "Preliminary term sheets with indicative pricing, sizing, and structure to borrowers." },
      { id: "1c", name: "Order Third-Party Reports", week: "4–8", description: "Appraisal, Phase I environmental, property condition, seismic, zoning reports." },
      { id: "1d", name: "Underwriting & Modeling", week: "4–8", description: "Build UW model — stress test NOI, calculate LTV, DSCR, debt yield. Analyze T-12, rent rolls, leases." },
      { id: "1e", name: "Borrower Due Diligence", week: "4–8", description: "Sponsor financials, track record, litigation, OFAC/KYC checks, site inspections." },
      { id: "1f", name: "Legal Documentation", week: "4–8", description: "Draft loan docs: loan agreement, note, mortgage, assignment of leases, guaranty/carveout indemnity." },
      { id: "1g", name: "Loan Closing & Funding", week: "8–12", description: "Execute docs, fund loan, record mortgage. Loan lands on warehouse line." },
      { id: "1h", name: "Rate Lock / Hedge", week: "8–12", description: "Hedge interest rate exposure with Treasury shorts or swaps upon funding." },
    ],
  },
  {
    id: 2,
    name: "Pool Aggregation & Pre-Marketing",
    shortName: "Aggregation",
    weeks: "Wk 10–16",
    color: "#30D158",
    icon: "◇",
    tasks: [
      { id: "2a", name: "Pool Assembly & Selection", week: "10–12", description: "Select loans from warehouse. Target $700M–$1.2B. Evaluate diversification across property type, geography, size." },
      { id: "2b", name: "Multi-Seller Coordination", week: "10–12", description: "If multi-seller deal, coordinate with contributing banks on loan submissions and allocations." },
      { id: "2c", name: "Rating Agency Submission", week: "12–14", description: "Submit loan tapes to 2–3 agencies (DBRS, Fitch, Kroll, S&P). Agencies run proprietary models." },
      { id: "2d", name: "Subordination Negotiation", week: "12–14", description: "Negotiate credit enhancement levels. Bank wants lower sub; agencies want higher. Iterate pool composition." },
      { id: "2e", name: "B-Piece Buyer Marketing", week: "13–15", description: "Provide loan tape to B-piece buyers. They conduct independent UW, site visits, kick-out diligence." },
      { id: "2f", name: "B-Piece Negotiation", week: "13–15", description: "Negotiate B-piece pricing, kick-out rights, and special servicing appointment. Critical negotiation." },
      { id: "2g", name: "PSA Drafting", week: "14–16", description: "Deal counsel drafts Pooling & Servicing Agreement — waterfall, servicing standards, control rights." },
      { id: "2h", name: "Prospectus & Offering Docs", week: "14–16", description: "Draft prospectus supplement (SEC) or offering memo (144A). Prepare Annex A loan detail tables." },
      { id: "2i", name: "Servicer & Trustee Engagement", week: "14–16", description: "Engage master servicer, trustee, certificate administrator. Confirm servicing terms and fees." },
    ],
  },
  {
    id: 3,
    name: "Marketing & Pricing",
    shortName: "Marketing",
    weeks: "Wk 16–19",
    color: "#FF9F0A",
    icon: "△",
    tasks: [
      { id: "3a", name: "Prepare Marketing Materials", week: "16–17", description: "Investor presentation, deal summary, stratification tables by property type, geography, LTV, DSCR." },
      { id: "3b", name: "Pre-Marketing & Price Talk", week: "16–17", description: "Distribute prelim term sheets to investors. Set initial spread guidance based on comps and market." },
      { id: "3c", name: "Investor Roadshow", week: "17–18", description: "In-person meetings and calls with major accounts. Walk through pool, top 10 loans, key risks." },
      { id: "3d", name: "Book Building", week: "17–18", description: "Collect IOIs by tranche. Manage order book — track demand, investor quality, relationship value." },
      { id: "3e", name: "Final Pricing", week: "18–19", description: "Lock spreads on all tranches. AAA at S+95–110bps stepping wider down the stack. Confirm B-piece." },
      { id: "3f", name: "Bond Allocation", week: "18–19", description: "Allocate bonds based on order size, relationship, and investor quality. Unwind warehouse hedges." },
    ],
  },
  {
    id: 4,
    name: "Closing & Settlement",
    shortName: "Closing",
    weeks: "Wk 19–21",
    color: "#FF453A",
    icon: "□",
    tasks: [
      { id: "4a", name: "Finalize Legal Docs", week: "19–20", description: "PSA, prospectus supplement, mortgage assignments, servicing agreements, legal opinions." },
      { id: "4b", name: "Final Ratings Issued", week: "19–20", description: "Rating agencies publish final ratings and presale reports for each tranche." },
      { id: "4c", name: "Mortgage Assignments", week: "19–20", description: "Assign mortgages from originating bank to securitization trust. Transfer loan files to master servicer." },
      { id: "4d", name: "Closing Day Execution", week: "20–21", description: "Trust formed, bonds issued via DTC. Investors wire funds. Warehouse lines repaid." },
      { id: "4e", name: "Gain-on-Sale Recognition", week: "20–21", description: "Book revenue: bond proceeds + fees – funding costs – deal expenses – hedge P&L." },
      { id: "4f", name: "Deal Expense Settlement", week: "20–21", description: "Pay legal, rating agency fees, trustee fees, printing, accounting, and other deal costs." },
    ],
  },
  {
    id: 5,
    name: "Post-Closing & Surveillance",
    shortName: "Post-Close",
    weeks: "Wk 21–24+",
    color: "#BF5AF2",
    icon: "○",
    tasks: [
      { id: "5a", name: "Servicer Loan Boarding", week: "21–22", description: "Master servicer boards loans — payment instructions, escrows, reserves, lockbox setup." },
      { id: "5b", name: "First Servicer Report", week: "21–22", description: "Distribute initial CREFC-standard reporting and trustee remittance reports to certificate holders." },
      { id: "5c", name: "Rep & Warranty Monitoring", week: "22–24", description: "Monitor exposure — early defaults from origination defects may trigger repurchase obligations." },
      { id: "5d", name: "Ongoing Surveillance", week: "22–24+", description: "Track loan performance. Special servicer handles troubled loans — workouts, mods, foreclosures." },
      { id: "5e", name: "Secondary Market Making", week: "22–24+", description: "Provide secondary liquidity for bonds issued. Maintain trading desk coverage for the deal." },
      { id: "5f", name: "Pipeline Restart", week: "22+", description: "Begin filling next deal pipeline. The cycle restarts." },
    ],
  },
];

const STATUS_OPTIONS = [
  { value: "not_started", label: "Not Started", color: "#3A3A3C", textColor: "#8E8E93" },
  { value: "in_progress", label: "In Progress", color: "#1C3A5E", textColor: "#0A84FF" },
  { value: "blocked", label: "Blocked", color: "#5E1C1C", textColor: "#FF453A" },
  { value: "complete", label: "Complete", color: "#1C3A1C", textColor: "#30D158" },
];

const PRIORITY_OPTIONS = [
  { value: "normal", label: "—", color: "transparent" },
  { value: "high", label: "HIGH", color: "#FF453A" },
  { value: "critical", label: "CRIT", color: "#FF9F0A" },
];

const STORAGE_KEY = "cmbs-tracker-state";

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn("Failed to load saved state:", e);
  }
  return null;
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Failed to save state:", e);
  }
}

function getDefaultState() {
  const initial = {};
  PHASES.forEach((phase) => {
    phase.tasks.forEach((task) => {
      initial[task.id] = { status: "not_started", priority: "normal", notes: "" };
    });
  });
  return initial;
}

function getStatusStyle(status) {
  return STATUS_OPTIONS.find((s) => s.value === status) || STATUS_OPTIONS[0];
}

function getPriorityStyle(priority) {
  return PRIORITY_OPTIONS.find((p) => p.value === priority) || PRIORITY_OPTIONS[0];
}

export default function App() {
  const [taskStates, setTaskStates] = useState(() => {
    return loadState() || getDefaultState();
  });

  const [activePhase, setActivePhase] = useState(1);
  const [expandedTask, setExpandedTask] = useState(null);
  const [editingNotes, setEditingNotes] = useState(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [viewMode, setViewMode] = useState("phases");
  const [mounted, setMounted] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-save to localStorage whenever taskStates changes
  useEffect(() => {
    saveState(taskStates);
    setLastSaved(new Date());
  }, [taskStates]);

  const updateTask = useCallback((taskId, field, value) => {
    setTaskStates((prev) => ({
      ...prev,
      [taskId]: { ...prev[taskId], [field]: value },
    }));
  }, []);

  const resetAll = () => {
    setTaskStates(getDefaultState());
    setShowResetConfirm(false);
    setExpandedTask(null);
  };

  const getPhaseProgress = (phase) => {
    const total = phase.tasks.length;
    const complete = phase.tasks.filter((t) => taskStates[t.id]?.status === "complete").length;
    const inProgress = phase.tasks.filter((t) => taskStates[t.id]?.status === "in_progress").length;
    const blocked = phase.tasks.filter((t) => taskStates[t.id]?.status === "blocked").length;
    return { total, complete, inProgress, blocked, pct: Math.round((complete / total) * 100) };
  };

  const totalTasks = PHASES.reduce((sum, p) => sum + p.tasks.length, 0);
  const completedTasks = PHASES.reduce(
    (sum, p) => sum + p.tasks.filter((t) => taskStates[t.id]?.status === "complete").length,
    0
  );
  const blockedTasks = PHASES.reduce(
    (sum, p) => sum + p.tasks.filter((t) => taskStates[t.id]?.status === "blocked").length,
    0
  );
  const inProgressTasks = PHASES.reduce(
    (sum, p) => sum + p.tasks.filter((t) => taskStates[t.id]?.status === "in_progress").length,
    0
  );
  const overallPct = Math.round((completedTasks / totalTasks) * 100);

  const currentPhase = PHASES.find((p) => p.id === activePhase);

  const startNoteEdit = (taskId) => {
    setEditingNotes(taskId);
    setNotesDraft(taskStates[taskId]?.notes || "");
  };

  const saveNotes = (taskId) => {
    updateTask(taskId, "notes", notesDraft);
    setEditingNotes(null);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0D0D0F",
        color: "#E5E5EA",
        fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
        padding: "0",
        overflow: "hidden",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        * { box-sizing: border-box; }
        body { margin: 0; background: #0D0D0F; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #3A3A3C; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #636366; }
      `}</style>

      {/* Header */}
      <div
        style={{
          background: "linear-gradient(180deg, #1A1A1E 0%, #0D0D0F 100%)",
          borderBottom: "1px solid #2C2C2E",
          padding: "24px 32px 20px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                color: "#636366",
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginBottom: "6px",
              }}
            >
              CMBS CONDUIT EXECUTION
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: "28px",
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "-0.5px",
              }}
            >
              Deal Tracker
            </h1>
          </div>

          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            {/* Last saved indicator */}
            {lastSaved && (
              <span style={{ fontSize: "10px", color: "#636366", fontFamily: "'JetBrains Mono', monospace" }}>
                saved {lastSaved.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            )}

            {/* Reset Button */}
            <button
              onClick={() => setShowResetConfirm(true)}
              style={{
                padding: "8px 14px",
                fontSize: "11px",
                fontWeight: 600,
                fontFamily: "'DM Sans', sans-serif",
                border: "1px solid #3A3A3C",
                borderRadius: "8px",
                background: "transparent",
                color: "#8E8E93",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = "#FF453A";
                e.target.style.color = "#FF453A";
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = "#3A3A3C";
                e.target.style.color = "#8E8E93";
              }}
            >
              Reset All
            </button>

            {/* View Toggle */}
            <div
              style={{
                display: "flex",
                background: "#1C1C1E",
                borderRadius: "8px",
                border: "1px solid #2C2C2E",
                overflow: "hidden",
              }}
            >
              {["phases", "timeline"].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  style={{
                    padding: "8px 16px",
                    fontSize: "12px",
                    fontWeight: 600,
                    fontFamily: "'DM Sans', sans-serif",
                    border: "none",
                    cursor: "pointer",
                    background: viewMode === mode ? "#2C2C2E" : "transparent",
                    color: viewMode === mode ? "#FFFFFF" : "#636366",
                    textTransform: "capitalize",
                    transition: "all 0.2s",
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div style={{ display: "flex", gap: "32px", marginTop: "20px", alignItems: "center" }}>
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "6px",
                alignItems: "baseline",
              }}
            >
              <span style={{ fontSize: "12px", color: "#8E8E93" }}>Overall Progress</span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#FFFFFF",
                }}
              >
                {overallPct}%
              </span>
            </div>
            <div
              style={{
                height: "4px",
                background: "#2C2C2E",
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${overallPct}%`,
                  background: "linear-gradient(90deg, #0A84FF, #30D158)",
                  borderRadius: "2px",
                  transition: "width 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              />
            </div>
          </div>

          {[
            { label: "Total", value: totalTasks, color: "#8E8E93" },
            { label: "Active", value: inProgressTasks, color: "#0A84FF" },
            { label: "Blocked", value: blockedTasks, color: "#FF453A" },
            { label: "Done", value: completedTasks, color: "#30D158" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center", minWidth: "56px" }}>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: stat.color,
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: "10px", color: "#636366", marginTop: "4px", letterSpacing: "0.5px" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            animation: "fadeIn 0.15s ease",
          }}
          onClick={() => setShowResetConfirm(false)}
        >
          <div
            style={{
              background: "#1C1C1E",
              border: "1px solid #3A3A3C",
              borderRadius: "14px",
              padding: "28px",
              maxWidth: "380px",
              textAlign: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#FFFFFF", marginBottom: "8px" }}>
              Reset All Tasks?
            </div>
            <div style={{ fontSize: "13px", color: "#8E8E93", marginBottom: "24px", lineHeight: 1.5 }}>
              This will clear all statuses, priorities, and notes. This cannot be undone.
            </div>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button
                onClick={() => setShowResetConfirm(false)}
                style={{
                  padding: "10px 24px",
                  fontSize: "13px",
                  fontWeight: 600,
                  fontFamily: "'DM Sans', sans-serif",
                  border: "1px solid #3A3A3C",
                  borderRadius: "8px",
                  background: "transparent",
                  color: "#8E8E93",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={resetAll}
                style={{
                  padding: "10px 24px",
                  fontSize: "13px",
                  fontWeight: 600,
                  fontFamily: "'DM Sans', sans-serif",
                  border: "none",
                  borderRadius: "8px",
                  background: "#FF453A",
                  color: "#FFFFFF",
                  cursor: "pointer",
                }}
              >
                Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}

      {viewMode === "phases" ? (
        <div style={{ display: "flex", height: "calc(100vh - 160px)" }}>
          {/* Phase Sidebar */}
          <div
            style={{
              width: "260px",
              borderRight: "1px solid #2C2C2E",
              padding: "16px 12px",
              overflowY: "auto",
              flexShrink: 0,
            }}
          >
            {PHASES.map((phase) => {
              const progress = getPhaseProgress(phase);
              const isActive = activePhase === phase.id;
              return (
                <button
                  key={phase.id}
                  onClick={() => setActivePhase(phase.id)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "14px 14px",
                    marginBottom: "4px",
                    background: isActive ? `${phase.color}12` : "transparent",
                    border: isActive ? `1px solid ${phase.color}30` : "1px solid transparent",
                    borderRadius: "10px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                    <span
                      style={{
                        fontSize: "16px",
                        color: phase.color,
                        opacity: isActive ? 1 : 0.5,
                      }}
                    >
                      {phase.icon}
                    </span>
                    <div>
                      <div
                        style={{
                          fontSize: "13px",
                          fontWeight: 600,
                          color: isActive ? "#FFFFFF" : "#8E8E93",
                          lineHeight: 1.2,
                        }}
                      >
                        {phase.shortName}
                      </div>
                      <div
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "10px",
                          color: "#636366",
                          marginTop: "2px",
                        }}
                      >
                        {phase.weeks}
                      </div>
                    </div>
                  </div>

                  {/* Mini progress */}
                  <div style={{ display: "flex", gap: "2px" }}>
                    {phase.tasks.map((task) => {
                      const st = taskStates[task.id]?.status || "not_started";
                      const c =
                        st === "complete"
                          ? "#30D158"
                          : st === "in_progress"
                          ? "#0A84FF"
                          : st === "blocked"
                          ? "#FF453A"
                          : "#2C2C2E";
                      return (
                        <div
                          key={task.id}
                          style={{
                            flex: 1,
                            height: "3px",
                            borderRadius: "1.5px",
                            background: c,
                            transition: "background 0.3s",
                          }}
                        />
                      );
                    })}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: "6px",
                    }}
                  >
                    <span style={{ fontSize: "10px", color: "#636366" }}>
                      {progress.complete}/{progress.total} complete
                    </span>
                    {progress.blocked > 0 && (
                      <span style={{ fontSize: "10px", color: "#FF453A", fontWeight: 600 }}>
                        {progress.blocked} blocked
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Task List */}
          <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px" }}>
            {currentPhase && (
              <>
                <div style={{ marginBottom: "20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ fontSize: "22px", color: currentPhase.color }}>{currentPhase.icon}</span>
                    <div>
                      <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 700, color: "#FFFFFF" }}>
                        {currentPhase.name}
                      </h2>
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "12px",
                          color: "#636366",
                        }}
                      >
                        {currentPhase.weeks}
                      </span>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {currentPhase.tasks.map((task, i) => {
                    const state = taskStates[task.id];
                    const statusStyle = getStatusStyle(state.status);
                    const priorityStyle = getPriorityStyle(state.priority);
                    const isExpanded = expandedTask === task.id;

                    return (
                      <div
                        key={task.id}
                        style={{
                          background: isExpanded ? "#1C1C1E" : "#141416",
                          border: `1px solid ${isExpanded ? "#3A3A3C" : "#2C2C2E"}`,
                          borderRadius: "10px",
                          overflow: "hidden",
                          transition: "all 0.2s",
                          animation: mounted ? `fadeSlideIn 0.3s ease ${i * 0.04}s both` : "none",
                        }}
                      >
                        {/* Task Row */}
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "12px 16px",
                            gap: "12px",
                            cursor: "pointer",
                          }}
                          onClick={() => setExpandedTask(isExpanded ? null : task.id)}
                        >
                          {/* Status Dot */}
                          <div
                            style={{
                              width: "8px",
                              height: "8px",
                              borderRadius: "50%",
                              background: statusStyle.textColor,
                              flexShrink: 0,
                              boxShadow: state.status === "blocked" ? `0 0 8px ${statusStyle.textColor}40` : "none",
                            }}
                          />

                          {/* Task Name */}
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div
                              style={{
                                fontSize: "13px",
                                fontWeight: 600,
                                color: state.status === "complete" ? "#636366" : "#E5E5EA",
                                textDecoration: state.status === "complete" ? "line-through" : "none",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {task.name}
                            </div>
                          </div>

                          {/* Week Badge */}
                          <span
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: "10px",
                              color: "#636366",
                              background: "#2C2C2E",
                              padding: "3px 8px",
                              borderRadius: "4px",
                              flexShrink: 0,
                            }}
                          >
                            Wk {task.week}
                          </span>

                          {/* Priority */}
                          {state.priority !== "normal" && (
                            <span
                              style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "9px",
                                fontWeight: 700,
                                color: priorityStyle.color,
                                letterSpacing: "0.5px",
                              }}
                            >
                              {priorityStyle.label}
                            </span>
                          )}

                          {/* Notes indicator */}
                          {state.notes && (
                            <span style={{ fontSize: "10px", color: "#636366" }}>📝</span>
                          )}

                          {/* Status Badge */}
                          <span
                            style={{
                              fontSize: "10px",
                              fontWeight: 600,
                              color: statusStyle.textColor,
                              background: statusStyle.color,
                              padding: "4px 10px",
                              borderRadius: "6px",
                              flexShrink: 0,
                              minWidth: "72px",
                              textAlign: "center",
                              fontFamily: "'DM Sans', sans-serif",
                            }}
                          >
                            {statusStyle.label}
                          </span>

                          {/* Expand Arrow */}
                          <span
                            style={{
                              fontSize: "10px",
                              color: "#636366",
                              transform: isExpanded ? "rotate(90deg)" : "rotate(0)",
                              transition: "transform 0.2s",
                            }}
                          >
                            ▶
                          </span>
                        </div>

                        {/* Expanded Details */}
                        {isExpanded && (
                          <div
                            style={{
                              padding: "0 16px 16px",
                              borderTop: "1px solid #2C2C2E",
                            }}
                          >
                            <p
                              style={{
                                fontSize: "12px",
                                color: "#8E8E93",
                                lineHeight: 1.6,
                                margin: "12px 0 16px",
                              }}
                            >
                              {task.description}
                            </p>

                            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "flex-start" }}>
                              {/* Status Selector */}
                              <div>
                                <label style={{ fontSize: "10px", color: "#636366", display: "block", marginBottom: "6px", letterSpacing: "0.5px" }}>
                                  STATUS
                                </label>
                                <div style={{ display: "flex", gap: "4px" }}>
                                  {STATUS_OPTIONS.map((opt) => (
                                    <button
                                      key={opt.value}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        updateTask(task.id, "status", opt.value);
                                      }}
                                      style={{
                                        padding: "5px 10px",
                                        fontSize: "10px",
                                        fontWeight: 600,
                                        fontFamily: "'DM Sans', sans-serif",
                                        border: state.status === opt.value ? `1px solid ${opt.textColor}` : "1px solid #3A3A3C",
                                        borderRadius: "6px",
                                        background: state.status === opt.value ? opt.color : "transparent",
                                        color: state.status === opt.value ? opt.textColor : "#636366",
                                        cursor: "pointer",
                                        transition: "all 0.15s",
                                      }}
                                    >
                                      {opt.label}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Priority Selector */}
                              <div>
                                <label style={{ fontSize: "10px", color: "#636366", display: "block", marginBottom: "6px", letterSpacing: "0.5px" }}>
                                  PRIORITY
                                </label>
                                <div style={{ display: "flex", gap: "4px" }}>
                                  {PRIORITY_OPTIONS.map((opt) => (
                                    <button
                                      key={opt.value}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        updateTask(task.id, "priority", opt.value);
                                      }}
                                      style={{
                                        padding: "5px 10px",
                                        fontSize: "10px",
                                        fontWeight: 600,
                                        fontFamily: "'DM Sans', sans-serif",
                                        border:
                                          state.priority === opt.value
                                            ? `1px solid ${opt.color === "transparent" ? "#636366" : opt.color}`
                                            : "1px solid #3A3A3C",
                                        borderRadius: "6px",
                                        background: state.priority === opt.value ? (opt.color === "transparent" ? "#2C2C2E" : `${opt.color}20`) : "transparent",
                                        color: state.priority === opt.value ? (opt.color === "transparent" ? "#8E8E93" : opt.color) : "#636366",
                                        cursor: "pointer",
                                        transition: "all 0.15s",
                                      }}
                                    >
                                      {opt.value === "normal" ? "Normal" : opt.label}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Notes */}
                              <div style={{ flex: 1, minWidth: "200px" }}>
                                <label style={{ fontSize: "10px", color: "#636366", display: "block", marginBottom: "6px", letterSpacing: "0.5px" }}>
                                  NOTES
                                </label>
                                {editingNotes === task.id ? (
                                  <div style={{ display: "flex", gap: "6px" }}>
                                    <input
                                      type="text"
                                      value={notesDraft}
                                      onChange={(e) => setNotesDraft(e.target.value)}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") saveNotes(task.id);
                                        if (e.key === "Escape") setEditingNotes(null);
                                      }}
                                      autoFocus
                                      placeholder="Add a note..."
                                      style={{
                                        flex: 1,
                                        background: "#0D0D0F",
                                        border: "1px solid #3A3A3C",
                                        borderRadius: "6px",
                                        padding: "6px 10px",
                                        fontSize: "11px",
                                        color: "#E5E5EA",
                                        fontFamily: "'DM Sans', sans-serif",
                                        outline: "none",
                                      }}
                                    />
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        saveNotes(task.id);
                                      }}
                                      style={{
                                        padding: "6px 12px",
                                        fontSize: "10px",
                                        fontWeight: 600,
                                        background: "#0A84FF",
                                        color: "#FFF",
                                        border: "none",
                                        borderRadius: "6px",
                                        cursor: "pointer",
                                        fontFamily: "'DM Sans', sans-serif",
                                      }}
                                    >
                                      Save
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      startNoteEdit(task.id);
                                    }}
                                    style={{
                                      background: "transparent",
                                      border: "1px dashed #3A3A3C",
                                      borderRadius: "6px",
                                      padding: "6px 10px",
                                      fontSize: "11px",
                                      color: state.notes ? "#8E8E93" : "#636366",
                                      cursor: "pointer",
                                      fontFamily: "'DM Sans', sans-serif",
                                      textAlign: "left",
                                      width: "100%",
                                    }}
                                  >
                                    {state.notes || "Click to add notes..."}
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        /* Timeline View */
        <div style={{ padding: "24px 32px", overflowX: "auto", overflowY: "auto", height: "calc(100vh - 160px)" }}>
          <div style={{ minWidth: "900px", position: "relative" }}>
            {/* Week Headers */}
            <div style={{ display: "flex", marginBottom: "16px", paddingLeft: "180px" }}>
              {Array.from({ length: 24 }, (_, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    minWidth: "36px",
                    textAlign: "center",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "9px",
                    color: "#636366",
                    padding: "4px 0",
                  }}
                >
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Phase Rows */}
            {PHASES.map((phase) => (
              <div key={phase.id} style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: phase.color,
                    marginBottom: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span>{phase.icon}</span>
                  {phase.shortName}
                </div>

                {phase.tasks.map((task) => {
                  const state = taskStates[task.id];
                  const weekParts = task.week.replace("+", "").split("–");
                  const startWeek = parseInt(weekParts[0]) - 1;
                  const endWeek = weekParts[1] ? parseInt(weekParts[1]) : parseInt(weekParts[0]);
                  const duration = endWeek - startWeek;

                  return (
                    <div
                      key={task.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "3px",
                        height: "24px",
                      }}
                    >
                      <div
                        style={{
                          width: "180px",
                          fontSize: "10px",
                          color: "#8E8E93",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          paddingRight: "12px",
                          flexShrink: 0,
                        }}
                      >
                        {task.name}
                      </div>
                      <div style={{ flex: 1, display: "flex", position: "relative" }}>
                        {Array.from({ length: 24 }, (_, i) => (
                          <div
                            key={i}
                            style={{
                              flex: 1,
                              minWidth: "36px",
                              borderLeft: "1px solid #1C1C1E",
                              height: "24px",
                            }}
                          />
                        ))}
                        <div
                          style={{
                            position: "absolute",
                            left: `${(startWeek / 24) * 100}%`,
                            width: `${(duration / 24) * 100}%`,
                            height: "18px",
                            top: "3px",
                            borderRadius: "4px",
                            background:
                              state.status === "complete"
                                ? "#30D15840"
                                : state.status === "in_progress"
                                ? `${phase.color}50`
                                : state.status === "blocked"
                                ? "#FF453A40"
                                : `${phase.color}20`,
                            border: `1px solid ${
                              state.status === "complete"
                                ? "#30D15860"
                                : state.status === "blocked"
                                ? "#FF453A60"
                                : `${phase.color}40`
                            }`,
                            transition: "all 0.3s",
                            cursor: "pointer",
                          }}
                          onClick={() => {
                            setViewMode("phases");
                            setActivePhase(phase.id);
                            setExpandedTask(task.id);
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
