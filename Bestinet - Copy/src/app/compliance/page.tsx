"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import { useToast } from "@/components/Toast";

interface Employer {
  id: string;
  name: string;
  sector: string;
  workers: number;
  riskScore: number;
  issues: string[];
  permitExpiry: string;
  lastAudit: string;
}

const EMPLOYERS: Employer[] = [
  { id: "EMP-0394", name: "Global Construction Sdn Bhd", sector: "Construction", workers: 245, riskScore: 82, issues: ["12 permits expiring within 30 days", "2 workers missing FOMEMA"], permitExpiry: "2026-05-12", lastAudit: "2026-03-15" },
  { id: "EMP-1120", name: "MegaPlant Manufacturing", sector: "Manufacturing", workers: 189, riskScore: 34, issues: ["Accommodation inspection overdue"], permitExpiry: "2026-08-20", lastAudit: "2026-02-28" },
  { id: "EMP-0882", name: "AgroHarvest Plantations", sector: "Agriculture", workers: 520, riskScore: 61, issues: ["Unusual overtime patterns detected", "3 wage complaints filed"], permitExpiry: "2026-06-30", lastAudit: "2026-01-10" },
  { id: "EMP-2301", name: "KL Services Group", sector: "Services", workers: 78, riskScore: 12, issues: [], permitExpiry: "2027-01-15", lastAudit: "2026-04-01" },
  { id: "EMP-1456", name: "FastBuild Engineering", sector: "Construction", workers: 156, riskScore: 93, issues: ["4 workers with expired permits STILL ACTIVE", "Sector mismatch for 8 workers", "Failed last compliance audit"], permitExpiry: "2026-04-20", lastAudit: "2026-03-28" },
  { id: "EMP-0567", name: "FreshMart Food Processing", sector: "Manufacturing", workers: 92, riskScore: 28, issues: ["Minor documentation gaps"], permitExpiry: "2026-11-08", lastAudit: "2026-03-05" },
];

const AUDIT_HISTORY: Record<string, { date: string; type: string; result: string; officer: string }[]> = {
  "EMP-0394": [
    { date: "2026-03-15", type: "Scheduled Audit", result: "Partial Compliance", officer: "Ahmad bin Hassan" },
    { date: "2025-12-10", type: "Spot Check", result: "Compliant", officer: "Siti Nurhaliza" },
    { date: "2025-09-05", type: "Scheduled Audit", result: "Compliant", officer: "Ahmad bin Hassan" },
  ],
  "EMP-1456": [
    { date: "2026-03-28", type: "Scheduled Audit", result: "Non-Compliant", officer: "Lim Wei Ming" },
    { date: "2026-01-15", type: "Follow-up Audit", result: "Partial Compliance", officer: "Lim Wei Ming" },
    { date: "2025-11-20", type: "Scheduled Audit", result: "Non-Compliant", officer: "Ahmad bin Hassan" },
    { date: "2025-08-08", type: "Spot Check", result: "Non-Compliant", officer: "Siti Nurhaliza" },
  ],
};

function RiskBadge({ score }: { score: number }) {
  const level = score >= 70 ? "High" : score >= 40 ? "Medium" : "Low";
  const color = score >= 70 ? "bg-red-50 text-red-700 border-red-200" : score >= 40 ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-emerald-50 text-emerald-700 border-emerald-200";
  return <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${color}`}>{level} ({score})</span>;
}

function RiskBar({ score }: { score: number }) {
  const color = score >= 70 ? "bg-red-500" : score >= 40 ? "bg-amber-500" : "bg-emerald-500";
  return (
    <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
      <div className={`h-full rounded-full animate-progress ${color}`} style={{ width: `${score}%` }} />
    </div>
  );
}

export default function ComplianceMonitor() {
  const [selected, setSelected] = useState<Employer | null>(null);
  const [filter, setFilter] = useState<"all" | "high" | "medium" | "low">("all");
  const [auditModal, setAuditModal] = useState(false);
  const [historyModal, setHistoryModal] = useState(false);
  const [auditDate, setAuditDate] = useState("");
  const [auditType, setAuditType] = useState("Scheduled Audit");
  const [notifyModal, setNotifyModal] = useState(false);
  const [notifyEmployer, setNotifyEmployer] = useState<Employer | null>(null);
  const { showToast, ToastContainer } = useToast();

  const filtered = EMPLOYERS.filter((e) => {
    if (filter === "high") return e.riskScore >= 70;
    if (filter === "medium") return e.riskScore >= 40 && e.riskScore < 70;
    if (filter === "low") return e.riskScore < 40;
    return true;
  }).sort((a, b) => b.riskScore - a.riskScore);

  function handleScheduleAudit() {
    setAuditDate("");
    setAuditType("Scheduled Audit");
    setAuditModal(true);
  }

  function confirmScheduleAudit() {
    if (!selected) return;
    const ref = "AUD-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    showToast(`Audit ${ref} scheduled for ${selected.name} on ${auditDate || "next available date"}.`, "success");
    setAuditModal(false);
  }

  function handleViewHistory() {
    setHistoryModal(true);
  }

  function handleNotify(emp: Employer) {
    setNotifyEmployer(emp);
    setNotifyModal(true);
  }

  function confirmNotify() {
    if (!notifyEmployer) return;
    showToast(`Compliance notice sent to ${notifyEmployer.name} (${notifyEmployer.id}).`, "success");
    setNotifyModal(false);
  }

  function handleExportReport() {
    showToast("Compliance report exported as PDF.", "info");
  }

  const history = selected ? (AUDIT_HISTORY[selected.id] || [{ date: selected.lastAudit, type: "Scheduled Audit", result: "Compliant", officer: "Auto-assigned" }]) : [];

  return (
    <div className="max-w-6xl">
      <ToastContainer />

      {/* Schedule Audit Modal */}
      <Modal open={auditModal} onClose={() => setAuditModal(false)} title={`Schedule Audit — ${selected?.name}`}>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-gov-text block mb-1">Audit Type</label>
            <select value={auditType} onChange={(e) => setAuditType(e.target.value)} className="w-full border border-gov-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/30">
              <option>Scheduled Audit</option>
              <option>Spot Check</option>
              <option>Follow-up Audit</option>
              <option>Complaint Investigation</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gov-text block mb-1">Preferred Date</label>
            <input type="date" value={auditDate} onChange={(e) => setAuditDate(e.target.value)} className="w-full border border-gov-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/30" />
          </div>
          <div>
            <label className="text-xs font-medium text-gov-text block mb-1">Assign Officer</label>
            <select className="w-full border border-gov-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/30">
              <option>Auto-assign based on availability</option>
              <option>Officer Ahmad bin Hassan</option>
              <option>Officer Siti Nurhaliza</option>
              <option>Supervisor Lim Wei Ming</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gov-text block mb-1">Focus Areas (AI-suggested)</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {(selected?.issues || []).map((issue, i) => (
                <span key={i} className="text-[11px] bg-red-50 text-red-700 px-2.5 py-1 rounded-full">{issue}</span>
              ))}
              {(selected?.issues || []).length === 0 && <span className="text-xs text-gov-muted">No specific focus areas — general audit</span>}
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <button onClick={() => setAuditModal(false)} className="flex-1 px-4 py-2 bg-white border border-gov-border text-gov-text text-sm rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
            <button onClick={confirmScheduleAudit} className="flex-1 px-4 py-2 bg-gov-blue text-white text-sm font-medium rounded-lg hover:bg-gov-navy transition-colors">Schedule Audit</button>
          </div>
        </div>
      </Modal>

      {/* History Modal */}
      <Modal open={historyModal} onClose={() => setHistoryModal(false)} title={`Audit History — ${selected?.name}`}>
        <div className="space-y-3">
          {history.length > 0 ? history.map((h, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-gov-pale/50 rounded-lg">
              <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                h.result === "Compliant" ? "bg-emerald-500" : h.result === "Partial Compliance" ? "bg-amber-500" : "bg-red-500"
              }`} />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gov-text">{h.type}</p>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    h.result === "Compliant" ? "bg-emerald-50 text-emerald-700" : h.result === "Partial Compliance" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"
                  }`}>{h.result}</span>
                </div>
                <p className="text-xs text-gov-muted">{h.date} — {h.officer}</p>
              </div>
            </div>
          )) : (
            <p className="text-xs text-gov-muted text-center py-4">No audit history available</p>
          )}
          <button onClick={() => setHistoryModal(false)} className="w-full px-4 py-2 bg-gov-pale text-gov-text text-sm rounded-lg hover:bg-gray-200 transition-colors mt-2">Close</button>
        </div>
      </Modal>

      {/* Notify Modal */}
      <Modal open={notifyModal} onClose={() => setNotifyModal(false)} title={`Send Compliance Notice — ${notifyEmployer?.name}`}>
        <div className="space-y-4">
          <p className="text-sm text-gov-text">Send an official compliance notice to this employer regarding the following issues:</p>
          <div className="space-y-2">
            {(notifyEmployer?.issues || []).map((issue, i) => (
              <div key={i} className="flex items-start gap-2 text-xs bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                <svg className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01" />
                </svg>
                <span className="text-red-800">{issue}</span>
              </div>
            ))}
          </div>
          <div>
            <label className="text-xs font-medium text-gov-text block mb-1">Notice Type</label>
            <select className="w-full border border-gov-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/30">
              <option>Warning Notice — First notification</option>
              <option>Final Warning — Requires immediate action</option>
              <option>Show Cause Letter — Formal response required</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gov-text block mb-1">Response Deadline</label>
            <select className="w-full border border-gov-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/30">
              <option>7 days</option>
              <option>14 days</option>
              <option>30 days</option>
            </select>
          </div>
          <div className="flex gap-2 pt-2">
            <button onClick={() => setNotifyModal(false)} className="flex-1 px-4 py-2 bg-white border border-gov-border text-gov-text text-sm rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
            <button onClick={confirmNotify} className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors">Send Notice</button>
          </div>
        </div>
      </Modal>

      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gov-navy">Compliance Monitor</h1>
          <p className="text-sm text-gov-muted mt-1">AI-powered risk scoring and compliance tracking. All flags are advisory — enforcement requires human approval.</p>
        </div>
        <button onClick={handleExportReport} className="gov-btn-secondary text-xs flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export Report
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        <div className="stat-card border-l-4 border-l-red-500">
          <p className="text-xs text-gov-muted">High Risk Employers</p>
          <p className="text-2xl font-bold text-red-600">{EMPLOYERS.filter((e) => e.riskScore >= 70).length}</p>
          <p className="text-[10px] text-gov-muted mt-1">Require immediate attention</p>
        </div>
        <div className="stat-card border-l-4 border-l-amber-500">
          <p className="text-xs text-gov-muted">Medium Risk</p>
          <p className="text-2xl font-bold text-amber-600">{EMPLOYERS.filter((e) => e.riskScore >= 40 && e.riskScore < 70).length}</p>
          <p className="text-[10px] text-gov-muted mt-1">Monitor closely</p>
        </div>
        <div className="stat-card border-l-4 border-l-emerald-500">
          <p className="text-xs text-gov-muted">Low Risk</p>
          <p className="text-2xl font-bold text-emerald-600">{EMPLOYERS.filter((e) => e.riskScore < 40).length}</p>
          <p className="text-[10px] text-gov-muted mt-1">Compliant</p>
        </div>
        <div className="stat-card border-l-4 border-l-blue-500">
          <p className="text-xs text-gov-muted">Overall Compliance</p>
          <p className="text-2xl font-bold text-gov-blue">96.8%</p>
          <p className="text-[10px] text-gov-muted mt-1">Across all employers</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        {(["all", "high", "medium", "low"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
            filter === f ? "bg-gov-blue text-white" : "bg-white text-gov-text border border-gov-border"
          }`}>
            {f === "all" ? "All Employers" : `${f.charAt(0).toUpperCase() + f.slice(1)} Risk`}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Employer List */}
        <div className="col-span-2 bg-white rounded-lg border border-gov-border shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-gov-border bg-gov-pale/50">
            <div className="grid grid-cols-12 text-[10px] text-gov-muted font-semibold uppercase tracking-wide">
              <div className="col-span-4">Employer</div>
              <div className="col-span-2">Sector</div>
              <div className="col-span-1 text-center">Workers</div>
              <div className="col-span-2 text-center">Risk Score</div>
              <div className="col-span-2 text-center">Risk Level</div>
              <div className="col-span-1"></div>
            </div>
          </div>
          <div className="divide-y divide-gray-50">
            {filtered.map((emp) => (
              <div key={emp.id} onClick={() => setSelected(emp)} className={`px-5 py-3.5 grid grid-cols-12 items-center hover:bg-gov-pale/30 cursor-pointer transition-colors ${selected?.id === emp.id ? "bg-gov-pale/50" : ""}`}>
                <div className="col-span-4">
                  <p className="text-sm font-medium text-gov-navy">{emp.name}</p>
                  <p className="text-[10px] text-gov-muted">{emp.id}</p>
                </div>
                <div className="col-span-2 text-xs text-gov-text">{emp.sector}</div>
                <div className="col-span-1 text-xs text-gov-text text-center">{emp.workers}</div>
                <div className="col-span-2 flex justify-center"><RiskBar score={emp.riskScore} /></div>
                <div className="col-span-2 flex justify-center"><RiskBadge score={emp.riskScore} /></div>
                <div className="col-span-1 flex justify-end">
                  <svg className="w-4 h-4 text-gov-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detail Panel */}
        <div className="bg-white rounded-lg border border-gov-border shadow-sm p-5">
          {selected ? (
            <div className="animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gov-navy">{selected.name}</h3>
                <RiskBadge score={selected.riskScore} />
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[10px] text-gov-muted uppercase tracking-wide mb-1">Details</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between"><span className="text-gov-muted">ID</span><span className="font-medium">{selected.id}</span></div>
                    <div className="flex justify-between"><span className="text-gov-muted">Sector</span><span className="font-medium">{selected.sector}</span></div>
                    <div className="flex justify-between"><span className="text-gov-muted">Workers</span><span className="font-medium">{selected.workers}</span></div>
                    <div className="flex justify-between"><span className="text-gov-muted">Permit Expiry</span><span className="font-medium">{selected.permitExpiry}</span></div>
                    <div className="flex justify-between"><span className="text-gov-muted">Last Audit</span><span className="font-medium">{selected.lastAudit}</span></div>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] text-gov-muted uppercase tracking-wide mb-2">AI-Detected Issues</p>
                  {selected.issues.length > 0 ? (
                    <div className="space-y-2">
                      {selected.issues.map((issue, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs bg-red-50/50 border border-red-100 rounded-lg px-3 py-2">
                          <svg className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01" />
                          </svg>
                          <span className="text-red-800">{issue}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      No issues detected
                    </div>
                  )}
                </div>

                <div className="pt-3 space-y-2">
                  <div className="flex gap-2">
                    <button onClick={handleScheduleAudit} className="gov-btn-primary flex-1 text-xs">
                      Schedule Audit
                    </button>
                    <button onClick={handleViewHistory} className="gov-btn-secondary flex-1 text-xs">
                      View History
                    </button>
                  </div>
                  {selected.issues.length > 0 && (
                    <button onClick={() => handleNotify(selected)} className="gov-btn-danger w-full text-xs">
                      Send Compliance Notice
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-center py-16">
              <div>
                <svg className="w-10 h-10 text-gray-200 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <p className="text-xs text-gov-muted">Select an employer to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
