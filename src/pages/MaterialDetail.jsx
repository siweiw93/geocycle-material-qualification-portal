import { CheckCircle2, Circle, FileText, FlaskConical, Send, XCircle } from "../components/Icons.jsx";
import React, { useState } from "react";
import AIAssistant from "../components/AIAssistant.jsx";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { timelineSteps } from "../data/mockData.js";

function InfoBlock({ title, rows }) {
  return (
    <Card className="p-5">
      <h2 className="mb-4 text-lg font-bold text-slate-900">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
            <p className="mt-1 font-semibold text-slate-900">{value}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function MaterialDetail({ profile }) {
  const [status, setStatus] = useState(profile.status);
  const [selectedPrompt, setSelectedPrompt] = useState("Summarize this material profile");

  const companyRows = [
    ["Company", profile.company],
    ["Contact", profile.contact],
    ["Email", profile.email],
    ["Phone", profile.phone],
    ["Address", profile.address]
  ];

  const materialRows = [
    ["Material", profile.material],
    ["Material Type", profile.materialType],
    ["Annual Volume", profile.annualVolume],
    ["Monthly Volume", profile.monthlyVolume],
    ["Physical State", profile.physicalState],
    ["Intended Plant", profile.plant]
  ];

  const qualityRows = [
    ["Heat Value", profile.heatValue],
    ["Moisture", profile.moisture],
    ["Ash", profile.ash],
    ["Chlorine", profile.chlorine],
    ["Sulfur", profile.sulfur],
    ["Notes", profile.notes]
  ];

  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
      <div className="space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-brand-700">{profile.id}</p>
            <h1 className="mt-1 text-3xl font-black text-slate-950">{profile.material}</h1>
            <p className="mt-2 text-slate-600">{profile.company}</p>
          </div>
          <StatusBadge status={status} />
        </div>

        <InfoBlock title="Company Info" rows={companyRows} />
        <InfoBlock title="Material Info" rows={materialRows} />
        <InfoBlock title="Quality Results" rows={qualityRows} />

        <Card className="p-5">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Uploaded Documents</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {profile.documents.map((document) => (
              <div key={document} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                <FileText className="text-brand-600" size={20} />
                <span className="text-sm font-semibold text-slate-800">{document}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Timeline</h2>
          <div className="grid gap-3 md:grid-cols-5">
            {timelineSteps.map((step, index) => {
              const complete = index < 3 || status === "Approved";
              return (
                <div key={step} className="rounded-xl border border-slate-200 bg-white p-4">
                  {complete ? (
                    <CheckCircle2 className="mb-3 text-brand-600" size={22} />
                  ) : (
                    <Circle className="mb-3 text-slate-300" size={22} />
                  )}
                  <p className="text-sm font-bold text-slate-800">{step}</p>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Status Actions</h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button variant="secondary" onClick={() => setStatus("More Info Needed")}>
              <Send size={17} />
              Request More Info
            </Button>
            <Button variant="secondary" onClick={() => setStatus("Lab Review")}>
              <FlaskConical size={17} />
              Send to Lab Review
            </Button>
            <Button variant="success" onClick={() => setStatus("Approved")}>
              <CheckCircle2 size={17} />
              Approve
            </Button>
            <Button variant="danger" onClick={() => setStatus("Rejected")}>
              <XCircle size={17} />
              Reject
            </Button>
          </div>
        </Card>
      </div>

      <AIAssistant selectedPrompt={selectedPrompt} setSelectedPrompt={setSelectedPrompt} />
    </main>
  );
}
