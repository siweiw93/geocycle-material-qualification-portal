import React from "react";
import { Eye, Filter, Plus } from "../components/Icons.jsx";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { dashboardStats, materialProfiles } from "../data/mockData.js";

const toneStyles = {
  blue: "bg-brand-50 text-brand-700",
  amber: "bg-amber-50 text-amber-700",
  indigo: "bg-indigo-50 text-indigo-700",
  green: "bg-emerald-50 text-emerald-700",
  red: "bg-red-50 text-red-700"
};

export default function Dashboard({ onNavigate, onSelectProfile }) {
  function viewProfile(profile) {
    onSelectProfile(profile);
    onNavigate("detail");
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Internal Dashboard</p>
          <h1 className="mt-1 text-3xl font-black text-slate-950">Material Qualification Queue</h1>
          <p className="mt-2 text-slate-600">Review material profile status, quality flags, and next actions in one place.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">
            <Filter size={17} />
            Filters
          </Button>
          <Button onClick={() => onNavigate("form")}>
            <Plus size={17} />
            New Profile
          </Button>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {dashboardStats.map((stat) => (
          <Card key={stat.label} className="p-5">
            <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
            <div className={`mt-4 inline-flex rounded-xl px-3 py-2 text-3xl font-black ${toneStyles[stat.tone]}`}>
              {stat.value}
            </div>
          </Card>
        ))}
      </section>

      <Card className="mt-6 overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-bold text-slate-900">Material Profiles</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left">
            <thead className="bg-slate-50 text-sm text-slate-500">
              <tr>
                <th className="px-5 py-3 font-bold">Company</th>
                <th className="px-5 py-3 font-bold">Material</th>
                <th className="px-5 py-3 font-bold">Annual Volume</th>
                <th className="px-5 py-3 font-bold">Plant</th>
                <th className="px-5 py-3 font-bold">Status</th>
                <th className="px-5 py-3 font-bold">Last Updated</th>
                <th className="px-5 py-3 font-bold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {materialProfiles.map((profile) => (
                <tr key={profile.id} className="hover:bg-brand-50/50">
                  <td className="px-5 py-4 font-semibold text-slate-900">{profile.company}</td>
                  <td className="px-5 py-4 text-slate-700">{profile.material}</td>
                  <td className="px-5 py-4 text-slate-700">{profile.annualVolume}</td>
                  <td className="px-5 py-4 text-slate-700">{profile.plant}</td>
                  <td className="px-5 py-4"><StatusBadge status={profile.status} /></td>
                  <td className="px-5 py-4 text-slate-700">{profile.updated}</td>
                  <td className="px-5 py-4">
                    <Button variant="secondary" onClick={() => viewProfile(profile)}>
                      <Eye size={16} />
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </main>
  );
}
