import React from "react";
import { BarChart3, ClipboardList, FilePlus2, Home, Sparkles } from "lucide-react";

const navItems = [
  { page: "landing", label: "Home", icon: Home },
  { page: "form", label: "New Profile", icon: FilePlus2 },
  { page: "dashboard", label: "Dashboard", icon: BarChart3 },
  { page: "detail", label: "Material Detail", icon: ClipboardList }
];

export default function AppShell({ page, onNavigate, children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <button className="flex items-center gap-3 text-left" onClick={() => onNavigate("landing")}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-sm font-black text-white">
              GC
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Geocycle</p>
              <p className="text-xs text-slate-500">Material Qualification Portal</p>
            </div>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    page === item.page
                      ? "bg-brand-50 text-brand-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700 sm:inline-flex">
            <Sparkles size={16} />
            AI-ready MVP
          </div>
        </div>

        <nav className="flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-2 md:hidden">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm font-semibold ${
                page === item.page ? "bg-brand-50 text-brand-700" : "text-slate-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {children}
    </div>
  );
}
