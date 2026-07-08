import React from "react";
import { ArrowRight, BarChart3, Database, FileCheck2, Workflow } from "../components/Icons.jsx";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";

const valueCards = [
  { title: "Digital Intake", description: "Replace PDF forms with guided customer data capture.", icon: FileCheck2 },
  { title: "Central Records", description: "Keep searchable material, chemistry, volume, and document data.", icon: Database },
  { title: "Approval Workflow", description: "Route submissions through Sales, Lab, Plant, and final decision.", icon: Workflow },
  { title: "Dashboard Visibility", description: "Track pending reviews, missing information, and approved streams.", icon: BarChart3 }
];

export default function LandingPage({ onNavigate }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft lg:grid-cols-[1fr_420px] lg:p-10">
        <div className="flex flex-col justify-center">
          <p className="mb-4 inline-flex w-fit rounded-full bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700 ring-1 ring-brand-100">
            Salesforce-connected onboarding concept
          </p>
          <h1 className="max-w-3xl text-4xl font-black tracking-normal text-slate-950 sm:text-5xl">
            Geocycle Material Qualification Portal
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Submit, review, and manage material profile information in one digital workflow.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => onNavigate("form")}>
              Start New Material Profile
              <ArrowRight size={18} />
            </Button>
            <Button variant="secondary" onClick={() => onNavigate("dashboard")}>
              View Dashboard
              <BarChart3 size={18} />
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-5">
          <div className="rounded-xl bg-white p-5 shadow-soft">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">Current workflow</p>
                <h2 className="text-xl font-black text-slate-900">Material review</h2>
              </div>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 ring-1 ring-amber-200">
                Pending
              </span>
            </div>
            <div className="space-y-3">
              {["Customer submitted form", "Sales validation", "Lab review", "Plant approval"].map((step, index) => (
                <div key={step} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3">
                  <div className={`h-3 w-3 rounded-full ${index < 2 ? "bg-brand-600" : "bg-slate-300"}`} />
                  <span className="text-sm font-semibold text-slate-700">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {valueCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title} className="p-5">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-slate-900">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{card.description}</p>
            </Card>
          );
        })}
      </section>
    </main>
  );
}
