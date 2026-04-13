"use client";

import { useState, useEffect } from "react";
import Modal from "@/components/Modal";
import { useToast } from "@/components/Toast";

const STATS = [
  { label: "Pekerja Aktif", labelEn: "Active Workers", value: 124850, change: "+2.4%", up: true },
  { label: "Permohonan Tertangguh", labelEn: "Pending Applications", value: 3420, change: "-12%", up: false },
  { label: "Kadar Pematuhan", labelEn: "Compliance Rate", value: 96.8, suffix: "%", change: "+1.2%", up: true },
  { label: "Amaran AI Hari Ini", labelEn: "AI Flags Today", value: 47, change: "+8", up: true },
];

const RECENT_ALERTS = [
  { id: 1, type: "warning", title: "Ketidaksepadanan dokumen dikesan", titleEn: "Document mismatch detected", desc: "Nama pasport berbeza dari permohonan — ID Pekerja #FW-28471", time: "3 min", module: "Pengesahan Dokumen", detail: "The AI document verification system detected a name discrepancy between the passport ('AHMAD BIN RAZAK') and the application form ('AHMAD RAZAK'). This may be a formatting issue but requires manual confirmation.\n\nWorker: FW-28471\nEmployer: EMP-0394 (Global Construction Sdn Bhd)\nDocument: Passport (Republic of Indonesia)\nConfidence: 64%" },
  { id: 2, type: "danger", title: "Permit tamat tempoh ditanda", titleEn: "Expired permit flagged", desc: "12 pekerja di bawah majikan EMP-0394 — permit tamat dalam 7 hari", time: "18 min", module: "Pematuhan", detail: "The compliance monitoring system has flagged 12 workers under Global Construction Sdn Bhd (EMP-0394) whose work permits will expire within 7 days.\n\nAffected workers: FW-28471, FW-28472, FW-28490, FW-28501, FW-28513, FW-28520, FW-28534, FW-28541, FW-28555, FW-28562, FW-28570, FW-28583\n\nRecommendation: Contact employer immediately to initiate renewal process or prepare repatriation documentation." },
  { id: 3, type: "info", title: "Corak anomali dikesan", titleEn: "Anomaly pattern detected", desc: "Lonjakan luar biasa permohonan dari Agen AG-1120 (3x volume normal)", time: "42 min", module: "Pengesanan Risiko", detail: "The risk detection engine has identified an unusual application pattern from recruitment Agent AG-1120 (Mega Recruitment Services).\n\nNormal monthly volume: ~45 applications\nCurrent month: 134 applications (3x increase)\n\nThis does not necessarily indicate wrongdoing but warrants investigation. AI confidence that this is anomalous: 78%." },
  { id: 4, type: "warning", title: "Ketidakselarasan sijil perubatan", titleEn: "Medical cert inconsistency", desc: "Tarikh FOMEMA sebelum tarikh pengeluaran pasport — ID Pekerja #FW-31092", time: "1 jam", module: "Pengesahan Dokumen", detail: "A chronological inconsistency was detected between documents for Worker FW-31092.\n\nFOMEMA certificate date: 2023-11-20\nPassport issue date: 2024-01-10\n\nThe medical certificate was issued before the current passport. This could indicate the medical was done under a previous passport, but requires verification." },
  { id: 5, type: "success", title: "Pengesahan kelompok selesai", titleEn: "Batch verification complete", desc: "142 dokumen disahkan secara automatik, 6 ditanda untuk semakan manual", time: "2 jam", module: "Pengesahan Dokumen", detail: "Batch document verification for today's submissions is complete.\n\nTotal processed: 148\nAuto-verified (passed all checks): 142 (95.9%)\nFlagged for manual review: 6 (4.1%)\n\nFlagged documents have been assigned to available officers." },
];

const ACTIVITY_FEED = [
  { action: "AI mengesahkan", detail: "38 dokumen pasport", time: "Baru sahaja" },
  { action: "Skor risiko dikemas kini", detail: "Majikan EMP-1205", time: "5 min lalu" },
  { action: "Semakan pematuhan", detail: "Sektor: Pembuatan", time: "12 min lalu" },
  { action: "Chatbot mengendalikan", detail: "23 pertanyaan sejam ini", time: "15 min lalu" },
  { action: "Anomali ditanda", detail: "Corak Agen AG-0882", time: "28 min lalu" },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix?: string }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const increment = target / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      if (step >= steps) { setCurrent(target); clearInterval(timer); }
      else setCurrent(Math.round(increment * step * 10) / 10);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);
  const display = target >= 1000 ? current.toLocaleString() : current % 1 === 0 ? current : current.toFixed(1);
  return <>{display}{suffix || ""}</>;
}

export default function Dashboard() {
  const [selectedAlert, setSelectedAlert] = useState<typeof RECENT_ALERTS[0] | null>(null);
  const [dismissed, setDismissed] = useState<Set<number>>(new Set());
  const { showToast, ToastContainer } = useToast();

  function handleDismiss(alertId: number) {
    setDismissed((prev) => new Set(prev).add(alertId));
    setSelectedAlert(null);
    showToast("Amaran telah diakui dan diarkibkan.", "success");
  }

  function handleEscalate(alert: typeof RECENT_ALERTS[0]) {
    const ref = "ESC-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    showToast(`Amaran telah dimajukan kepada penyelia. Ref: ${ref}`, "warning");
    setSelectedAlert(null);
  }

  function handleNavigateModule(href: string) {
    window.location.href = href;
  }

  const visibleAlerts = RECENT_ALERTS.filter((a) => !dismissed.has(a.id));

  return (
    <div className="max-w-7xl">
      <ToastContainer />

      <Modal open={!!selectedAlert} onClose={() => setSelectedAlert(null)} title={selectedAlert?.title || ""}>
        {selectedAlert && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className={`gov-badge ${
                selectedAlert.type === "danger" ? "bg-red-50 text-red-800 border-red-200" :
                selectedAlert.type === "warning" ? "bg-amber-50 text-amber-800 border-amber-200" :
                selectedAlert.type === "success" ? "bg-emerald-50 text-emerald-800 border-emerald-200" :
                "bg-gov-pale text-gov-blue border-gov-blue/20"
              }`}>{selectedAlert.module}</span>
              <span className="text-[10px] text-gov-muted">{selectedAlert.time} lalu</span>
            </div>
            <div className="text-sm text-gov-text leading-relaxed whitespace-pre-line bg-gov-cream rounded p-4 border border-gov-border">
              {selectedAlert.detail}
            </div>
            <div className="flex gap-2 pt-2">
              <button onClick={() => handleDismiss(selectedAlert.id)} className="gov-btn-secondary flex-1">Akui / Acknowledge</button>
              <button onClick={() => handleEscalate(selectedAlert)} className="flex-1 px-4 py-2 bg-amber-600 text-white text-xs font-semibold rounded hover:bg-amber-700 transition-colors">Majukan / Escalate</button>
              {(selectedAlert.module === "Pengesahan Dokumen") && (
                <button onClick={() => handleNavigateModule("/documents")} className="gov-btn-primary flex-1">Buka Modul</button>
              )}
              {(selectedAlert.module === "Pematuhan") && (
                <button onClick={() => handleNavigateModule("/compliance")} className="gov-btn-primary flex-1">Buka Modul</button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gov-navy">Papan Pemuka</h1>
        <p className="text-xs text-gov-muted mt-0.5">Gambaran keseluruhan operasi yang dipertingkatkan AI — Pemantauan masa nyata</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {STATS.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-[11px] font-semibold text-gov-muted">{stat.label}</p>
                <p className="text-[9px] text-gov-muted/60">{stat.labelEn}</p>
              </div>
              <div className={`text-[10px] font-bold px-2 py-0.5 rounded ${stat.up ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"}`}>
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-bold text-gov-navy">
              <AnimatedNumber target={stat.value} suffix={stat.suffix} />
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Alerts */}
        <div className="col-span-2 bg-white rounded-lg border border-gov-border shadow-sm">
          <div className="px-4 py-3 border-b border-gov-border flex items-center justify-between bg-gov-pale/50">
            <div>
              <h2 className="font-bold text-gov-navy text-sm">Amaran Dijana AI</h2>
              <p className="text-[10px] text-gov-muted">Klik amaran untuk butiran dan tindakan</p>
            </div>
            <span className="gov-badge bg-red-50 text-red-700 border-red-200">
              {visibleAlerts.filter((a) => a.type === "warning" || a.type === "danger").length} perlu perhatian
            </span>
          </div>
          <div className="divide-y divide-gov-border/50">
            {visibleAlerts.map((alert) => (
              <div key={alert.id} onClick={() => setSelectedAlert(alert)} className="px-4 py-3 hover:bg-gov-pale/30 transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                    alert.type === "danger" ? "bg-red-600" :
                    alert.type === "warning" ? "bg-amber-500" :
                    alert.type === "success" ? "bg-emerald-600" : "bg-gov-blue"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[13px] font-semibold text-gov-text">{alert.title}</p>
                      <span className="text-[9px] bg-gov-pale text-gov-blue px-1.5 py-0.5 rounded font-medium border border-gov-blue/10">{alert.module}</span>
                    </div>
                    <p className="text-[11px] text-gov-muted mt-0.5">{alert.desc}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[10px] text-gov-muted">{alert.time}</span>
                    <svg className="w-3.5 h-3.5 text-gov-muted/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
            {visibleAlerts.length === 0 && (
              <div className="px-5 py-10 text-center">
                <svg className="w-8 h-8 text-emerald-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-sm text-gov-muted">Semua amaran telah diakui</p>
              </div>
            )}
          </div>
        </div>

        {/* Activity */}
        <div className="bg-white rounded-lg border border-gov-border shadow-sm">
          <div className="px-4 py-3 border-b border-gov-border bg-gov-pale/50">
            <h2 className="font-bold text-gov-navy text-sm">Suapan Aktiviti AI</h2>
            <p className="text-[10px] text-gov-muted">Tindakan automatik terkini</p>
          </div>
          <div className="px-4 py-3 space-y-3.5">
            {ACTIVITY_FEED.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded bg-gov-pale flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 text-gov-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[12px] font-medium text-gov-text">{item.action}</p>
                  <p className="text-[11px] text-gov-muted">{item.detail}</p>
                  <p className="text-[9px] text-gov-muted/60 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Module quick access */}
      <div className="mt-6 grid grid-cols-4 gap-4">
        {[
          { label: "Pengesahan Dokumen", labelEn: "Document Verification", count: "1,247 hari ini", href: "/documents", color: "border-l-gov-blue" },
          { label: "Pemantauan Pematuhan", labelEn: "Compliance Monitor", count: "96.8% kadar", href: "/compliance", color: "border-l-amber-500" },
          { label: "Analitik Tenaga Kerja", labelEn: "Workforce Analytics", count: "12 cerapan", href: "/analytics", color: "border-l-emerald-600" },
          { label: "Pembantu AI", labelEn: "AI Assistant", count: "89 perbualan hari ini", href: "/chat", color: "border-l-gov-gold" },
        ].map((mod) => (
          <a key={mod.label} href={mod.href} className={`stat-card border-l-4 ${mod.color} hover:shadow-md transition-shadow group cursor-pointer`}>
            <p className="text-[13px] font-bold text-gov-navy group-hover:text-gov-blue transition-colors">{mod.label}</p>
            <p className="text-[10px] text-gov-muted">{mod.labelEn}</p>
            <p className="text-[11px] text-gov-muted/70 mt-2">{mod.count}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
