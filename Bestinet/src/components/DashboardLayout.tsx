"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

const NAV_ITEMS = [
  {
    label: "Papan Pemuka",
    labelEn: "Dashboard",
    href: "/",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    label: "Pengesahan Dokumen",
    labelEn: "Document Verification",
    href: "/documents",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    label: "Pemantauan Pematuhan",
    labelEn: "Compliance Monitor",
    href: "/compliance",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    label: "Analitik Tenaga Kerja",
    labelEn: "Workforce Analytics",
    href: "/analytics",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    label: "Pembantu AI",
    labelEn: "AI Assistant",
    href: "/chat",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[260px] bg-gov-navy flex flex-col flex-shrink-0">
        {/* Government header */}
        <div className="px-5 pt-5 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3 mb-3">
            {/* Coat of arms placeholder */}
            <div className="w-10 h-10 rounded-full border-2 border-gov-gold/60 flex items-center justify-center bg-white/5">
              <svg className="w-5 h-5 text-gov-gold" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm0 2.18l7 3.82v5c0 4.52-3.15 8.75-7 9.93-3.85-1.18-7-5.41-7-9.93V8l7-3.82z"/>
                <path d="M12 7l-3 5h2v4h2v-4h2l-3-5z"/>
              </svg>
            </div>
            <div>
              <h1 className="text-white font-bold text-base leading-tight">e-Pekerja</h1>
            </div>
          </div>
          <p className="text-white/40 text-[10px] leading-snug">Sistem Pengurusan Pekerja Asing</p>
          <p className="text-white/30 text-[9px]">Foreign Worker Management System</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-3 overflow-y-auto">
          <p className="px-5 text-[9px] font-bold uppercase tracking-widest text-white/30 mb-2">Navigasi</p>
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar-link mx-2 rounded ${isActive ? "sidebar-link-active" : "sidebar-link-inactive"}`}
              >
                {item.icon}
                <div>
                  <span className="block text-[13px] leading-tight">{item.label}</span>
                  <span className="block text-[10px] opacity-50 leading-tight">{item.labelEn}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* System status */}
        <div className="px-4 py-3 border-t border-white/10">
          <div className="bg-white/5 rounded px-3 py-2.5 border border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              <span className="text-white/70 text-[11px] font-medium">Sistem AI Aktif</span>
            </div>
            <p className="text-white/30 text-[9px] mt-1">Semua sistem beroperasi</p>
          </div>
        </div>

        {/* Version */}
        <div className="px-5 py-2 border-t border-white/5">
          <p className="text-white/20 text-[9px]">e-Pekerja v1.0 POC</p>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gov-border px-6 py-2.5 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-semibold text-gov-muted uppercase tracking-wider">
              Platform AI — Bukti Konsep
            </span>
            <span className="gov-badge bg-gov-gold/10 text-gov-gold border-gov-gold/30">
              Demo
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-gov-muted">
              {new Date().toLocaleDateString("ms-MY", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </span>
            <div className="w-px h-4 bg-gov-border" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gov-pale flex items-center justify-center">
                <svg className="w-4 h-4 text-gov-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gov-text leading-none">Pegawai Demo</p>
                <p className="text-[9px] text-gov-muted leading-none mt-0.5">Pentadbir Sistem</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-gov-cream">
          <div className="p-6">{children}</div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gov-border px-6 py-2 flex items-center justify-between flex-shrink-0">
          <p className="text-[9px] text-gov-muted">
            Hak Cipta &copy; 2026 Bestinet Sdn. Bhd. &middot; Semua hak terpelihara
          </p>
          <p className="text-[9px] text-gov-muted">
            Dikuasakan oleh EverAI Holdings Sdn Bhd
          </p>
        </footer>
      </div>
    </div>
  );
}
