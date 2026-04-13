"use client";

import { useState } from "react";

const MONTHLY_DATA = [
  { month: "Jul", workers: 118200, applications: 4200, approvalRate: 94 },
  { month: "Aug", workers: 119800, applications: 4500, approvalRate: 93 },
  { month: "Sep", workers: 120100, applications: 3800, approvalRate: 95 },
  { month: "Oct", workers: 121500, applications: 4100, approvalRate: 94 },
  { month: "Nov", workers: 122000, applications: 4800, approvalRate: 92 },
  { month: "Dec", workers: 121200, applications: 3200, approvalRate: 96 },
  { month: "Jan", workers: 122800, applications: 5100, approvalRate: 91 },
  { month: "Feb", workers: 123500, applications: 4900, approvalRate: 93 },
  { month: "Mar", workers: 124200, applications: 4600, approvalRate: 94 },
  { month: "Apr", workers: 124850, applications: 3420, approvalRate: 95 },
];

const FORECAST = [
  { month: "May", workers: 126100, confidence: 92 },
  { month: "Jun", workers: 127800, confidence: 87 },
  { month: "Jul", workers: 129200, confidence: 81 },
];

const SECTOR_DATA = [
  { sector: "Manufacturing", workers: 48200, pct: 38.6, trend: "+2.1%" },
  { sector: "Construction", workers: 31200, pct: 25.0, trend: "+4.3%" },
  { sector: "Agriculture", workers: 22100, pct: 17.7, trend: "-1.2%" },
  { sector: "Services", workers: 15800, pct: 12.7, trend: "+5.8%" },
  { sector: "Others", workers: 7550, pct: 6.0, trend: "+0.4%" },
];

const COUNTRY_DATA = [
  { country: "Indonesia", workers: 49940, pct: 40, flag: "🇮🇩" },
  { country: "Bangladesh", workers: 31212, pct: 25, flag: "🇧🇩" },
  { country: "Nepal", workers: 18727, pct: 15, flag: "🇳🇵" },
  { country: "Myanmar", workers: 12485, pct: 10, flag: "🇲🇲" },
  { country: "Others", workers: 12485, pct: 10, flag: "🌏" },
];

const AI_INSIGHTS = [
  { type: "trend", title: "Construction sector surge expected", desc: "Based on approved mega-project permits, construction worker demand projected to increase 15% in Q3 2026.", confidence: 88 },
  { type: "warning", title: "Seasonal agriculture drop predicted", desc: "Historical patterns suggest 8-12% reduction in agriculture sector renewals during Jul-Aug monsoon period.", confidence: 91 },
  { type: "opportunity", title: "Services sector growth opportunity", desc: "Services sector showing fastest growth (+5.8%). May require adjusted quota allocation in upcoming policy review.", confidence: 79 },
  { type: "risk", title: "Bangladesh corridor processing delays", desc: "Average processing time from Bangladesh increased 23% over 3 months. May indicate capacity bottleneck at source country.", confidence: 85 },
];

function BarChart({ data, maxVal }: { data: { label: string; value: number; forecast?: boolean }[]; maxVal: number }) {
  return (
    <div className="flex items-end gap-2 h-40">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full relative" style={{ height: "100%" }}>
            <div
              className={`absolute bottom-0 w-full rounded-t-md animate-progress ${
                d.forecast ? "bg-blue-200 border-2 border-dashed border-blue-400" : "bg-gov-blue"
              }`}
              style={{ height: `${(d.value / maxVal) * 100}%` }}
            />
          </div>
          <span className="text-[9px] text-gov-muted">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Analytics() {
  const [tab, setTab] = useState<"overview" | "forecast" | "insights">("overview");

  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gov-navy">Workforce Analytics</h1>
        <p className="text-sm text-gov-muted mt-1">AI-powered predictive analytics and workforce intelligence. All outputs are advisory only.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gov-pale rounded-lg p-1 w-fit mb-8">
        {([["overview", "Overview"], ["forecast", "AI Forecast"], ["insights", "AI Insights"]] as const).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-5 py-2 rounded-md text-xs font-medium transition-colors ${
              tab === key ? "bg-white text-gov-navy shadow-sm" : "text-gov-muted hover:text-gov-text"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="space-y-6 animate-fade-in">
          {/* Top stats */}
          <div className="grid grid-cols-4 gap-5">
            <div className="stat-card"><p className="text-xs text-gov-muted">Total Active Workers</p><p className="text-2xl font-bold">124,850</p></div>
            <div className="stat-card"><p className="text-xs text-gov-muted">Applications This Month</p><p className="text-2xl font-bold">3,420</p></div>
            <div className="stat-card"><p className="text-xs text-gov-muted">Approval Rate</p><p className="text-2xl font-bold">95%</p></div>
            <div className="stat-card"><p className="text-xs text-gov-muted">Source Countries</p><p className="text-2xl font-bold">15</p></div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Workforce trend */}
            <div className="bg-white rounded-lg border border-gov-border shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gov-navy mb-4">Active Workers (10-month trend)</h3>
              <BarChart
                data={MONTHLY_DATA.map((d) => ({ label: d.month, value: d.workers }))}
                maxVal={130000}
              />
            </div>

            {/* Application volume */}
            <div className="bg-white rounded-lg border border-gov-border shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gov-navy mb-4">Monthly Applications</h3>
              <BarChart
                data={MONTHLY_DATA.map((d) => ({ label: d.month, value: d.applications }))}
                maxVal={6000}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* By sector */}
            <div className="bg-white rounded-lg border border-gov-border shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gov-navy mb-4">By Sector</h3>
              <div className="space-y-3">
                {SECTOR_DATA.map((s) => (
                  <div key={s.sector}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gov-text font-medium">{s.sector}</span>
                      <span className="text-gov-muted">{s.workers.toLocaleString()} ({s.pct}%)</span>
                    </div>
                    <div className="h-2 bg-gov-pale rounded-full overflow-hidden">
                      <div className="h-full bg-gov-blue rounded-full animate-progress" style={{ width: `${s.pct}%` }} />
                    </div>
                    <p className="text-[10px] text-gov-muted mt-0.5">Trend: {s.trend}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* By country */}
            <div className="bg-white rounded-lg border border-gov-border shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gov-navy mb-4">By Source Country</h3>
              <div className="space-y-3">
                {COUNTRY_DATA.map((c) => (
                  <div key={c.country} className="flex items-center gap-3">
                    <span className="text-lg">{c.flag}</span>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gov-text font-medium">{c.country}</span>
                        <span className="text-gov-muted">{c.workers.toLocaleString()}</span>
                      </div>
                      <div className="h-2 bg-gov-pale rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-500 rounded-full animate-progress" style={{ width: `${c.pct}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "forecast" && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white rounded-lg border border-gov-border shadow-sm p-6">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-sm font-semibold text-gov-navy">AI Workforce Forecast</h3>
              <span className="text-[10px] bg-gov-pale text-gov-blue px-2 py-0.5 rounded-full font-medium">Predictive Model v2.1</span>
            </div>
            <p className="text-xs text-gov-muted mb-6">3-month forward projection based on historical trends, seasonal patterns, and policy indicators</p>

            <BarChart
              data={[
                ...MONTHLY_DATA.slice(-6).map((d) => ({ label: d.month, value: d.workers })),
                ...FORECAST.map((d) => ({ label: d.month, value: d.workers, forecast: true })),
              ]}
              maxVal={135000}
            />
            <div className="flex items-center gap-4 mt-4 justify-center">
              <div className="flex items-center gap-2 text-xs text-gov-muted">
                <div className="w-3 h-3 bg-gov-blue rounded-sm" /> Actual
              </div>
              <div className="flex items-center gap-2 text-xs text-gov-muted">
                <div className="w-3 h-3 bg-blue-200 border-2 border-dashed border-blue-400 rounded-sm" /> AI Forecast
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {FORECAST.map((f) => (
              <div key={f.month} className="bg-white rounded-lg border border-gov-border shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-gov-muted font-medium">{f.month} 2026 Forecast</p>
                  <span className="text-[10px] bg-gov-pale text-gov-blue px-2 py-0.5 rounded-full">{f.confidence}% confidence</span>
                </div>
                <p className="text-2xl font-bold text-gov-navy">{f.workers.toLocaleString()}</p>
                <p className="text-xs text-gov-blue mt-1">+{((f.workers - 124850) / 124850 * 100).toFixed(1)}% from current</p>
              </div>
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-xs text-amber-800"><span className="font-semibold">Advisory only:</span> These forecasts are AI-generated projections to support policy planning. They should not be used as the sole basis for decision-making.</p>
            </div>
          </div>
        </div>
      )}

      {tab === "insights" && (
        <div className="space-y-4 animate-fade-in">
          <p className="text-xs text-gov-muted mb-2">AI-generated insights based on pattern analysis across e-Pekerja data</p>
          {AI_INSIGHTS.map((insight, i) => (
            <div key={i} className="bg-white rounded-lg border border-gov-border shadow-sm p-5 hover:shadow-md transition-shadow animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  insight.type === "trend" ? "bg-gov-pale" :
                  insight.type === "warning" ? "bg-amber-50" :
                  insight.type === "opportunity" ? "bg-emerald-50" :
                  "bg-red-50"
                }`}>
                  {insight.type === "trend" ? (
                    <svg className="w-5 h-5 text-gov-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  ) : insight.type === "warning" ? (
                    <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  ) : insight.type === "opportunity" ? (
                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-semibold text-gov-navy">{insight.title}</h3>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      insight.type === "trend" ? "bg-gov-pale text-gov-blue" :
                      insight.type === "warning" ? "bg-amber-50 text-amber-700" :
                      insight.type === "opportunity" ? "bg-emerald-50 text-emerald-700" :
                      "bg-red-50 text-red-700"
                    }`}>
                      {insight.type.charAt(0).toUpperCase() + insight.type.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs text-gov-muted leading-relaxed">{insight.desc}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-16 h-1.5 bg-gov-pale rounded-full overflow-hidden">
                      <div className="h-full bg-gov-blue rounded-full animate-progress" style={{ width: `${insight.confidence}%` }} />
                    </div>
                    <span className="text-[10px] text-gov-muted">{insight.confidence}% confidence</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
