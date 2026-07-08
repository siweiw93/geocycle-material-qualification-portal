import React from "react";
import {
  BarChart3,
  Building2,
  ClipboardCheck,
  FilePlus2,
  Files,
  Home,
  LineChart,
  Recycle
} from "./Icons.jsx";

const items = [
  { id: "home", label: "Home", icon: Home },
  { id: "new", label: "New Material Profile", icon: FilePlus2 },
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "companies", label: "Companies", icon: Building2 },
  { id: "profiles", label: "Material Profiles", icon: Files },
  { id: "approvals", label: "Approvals", icon: ClipboardCheck },
  { id: "reports", label: "Reports", icon: LineChart }
];

export default function AppShell({ page, onNavigate, children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-slate-200 bg-white lg:block">
        <button className="flex w-full items-center gap-3 px-6 py-5 text-left" onClick={() => onNavigate("home")}>
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Recycle size={24} />
          </div>
          <div>
            <p className="text-sm font-black text-slate-950">Geocycle</p>
            <p className="text-xs font-semibold text-slate-500">Customer Material Intake</p>
          </div>
        </button>

        <nav className="mt-2 space-y-1 px-3">
          {items.map((item) => {
            const Icon = item.icon;
            const active = page === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition ${
                  active ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:ml-72 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Customer intake workflow</p>
            <h1 className="text-xl font-black text-slate-950">Geocycle Customer Material Intake Portal</h1>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-600 md:flex">
            Digital material profile
          </div>
        </div>
        <nav className="mt-3 flex gap-2 overflow-x-auto lg:hidden">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm font-semibold ${
                page === item.id ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="lg:ml-72">{children}</main>
    </div>
  );
}
