import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  FileSearch,
  Mail,
  Plus,
  Search,
  Send,
  ShieldAlert,
  UploadCloud
} from "./components/Icons.jsx";
import AppShell from "./components/AppShell.jsx";
import Button from "./components/Button.jsx";
import Card from "./components/Card.jsx";
import StatusBadge from "./components/StatusBadge.jsx";
import { Field, SelectInput, TextInput } from "./components/Field.jsx";
import {
  aiResponses,
  companies,
  dashboardStats,
  kpis,
  materialProfiles,
  recentActivity,
  workflowColumns
} from "./data/mockData.js";

const emptyWizard = {
  generatorName: "",
  facilityAddress: "",
  province: "",
  postalCode: "",
  technicalContact: "",
  phone: "",
  email: "",
  billingCompany: "",
  billingAddress: "",
  billingContact: "",
  billingPhone: "",
  billingEmail: "",
  shippingName: "",
  hazardClass: "",
  unId: "",
  packingGroup: "",
  rq: "No",
  containerType: "",
  quantity: "",
  frequency: "",
  materialName: "",
  process: "",
  materialQuantity: "",
  odor: "",
  intendedFacility: "",
  chlorine: "",
  sds: "",
  labReport: "",
  photos: "",
  compositionAttachment: "",
  numberOfPhases: "",
  color: "",
  liquidPercent: "",
  sludgePercent: "",
  solidPercent: "",
  powderPercent: "",
  gasPercent: "",
  specificGravity: "",
  density: "",
  ashPercent: "",
  flashPoint: "",
  boilingPoint: "",
  calorificValue: "",
  heatedOnArrival: "",
  certification: false,
  signature: ""
};

const regulatoryItems = [
  "Radioactive Waste",
  "Electronic Waste",
  "Infectious Waste",
  "Batteries",
  "Explosives",
  "Pesticides/Herbicides",
  "Asbestos",
  "CEPA Regulated Waste",
  "Municipal Waste"
];

const wizardSteps = [
  "Generator / Company Information",
  "Billing Information",
  "Shipping Information",
  "Material Information",
  "Regulatory Checklist",
  "Material Composition",
  "Physical Characteristics",
  "Documents and Certification"
];

const physicalFields = [
  ["Number of Phases", "numberOfPhases"],
  ["Color", "color"],
  ["Liquid %", "liquidPercent"],
  ["Sludge %", "sludgePercent"],
  ["Solid %", "solidPercent"],
  ["Powder %", "powderPercent"],
  ["Gas %", "gasPercent"],
  ["Specific Gravity", "specificGravity"],
  ["Density", "density"],
  ["Ash %", "ashPercent"],
  ["Flash Point", "flashPoint"],
  ["Boiling Point", "boilingPoint"],
  ["Calorific Value", "calorificValue"]
];

function Page({ children }) {
  return <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>;
}

function SectionHeader({ eyebrow, title, description, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        {eyebrow && <p className="text-xs font-black uppercase tracking-wide text-brand-700">{eyebrow}</p>}
        <h2 className="mt-1 text-2xl font-black text-slate-950">{title}</h2>
        {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>}
      </div>
      {action}
    </div>
  );
}

function KpiCard({ label, value, tone = "blue" }) {
  const tones = {
    blue: "bg-brand-50 text-brand-700",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700"
  };
  return (
    <Card className="p-5">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className={`mt-4 inline-flex rounded-lg px-3 py-2 text-3xl font-black ${tones[tone]}`}>{value}</p>
    </Card>
  );
}

function Home({ onNavigate }) {
  return (
    <Page>
      <SectionHeader
        eyebrow="Future digital workflow"
        title="Welcome to the Geocycle Customer Material Intake Portal"
        description="A guided digital intake, review, and approval workflow for customer material profiles."
        action={
          <Button onClick={() => onNavigate("new")}>
            Start New Material Profile <ArrowRight size={17} />
          </Button>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map(([label, value], index) => (
          <KpiCard key={label} label={label} value={value} tone={["blue", "amber", "blue", "green"][index]} />
        ))}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-bold text-slate-950">Recent Activity</h3>
            <ClipboardList className="text-brand-600" size={20} />
          </div>
          <div className="divide-y divide-slate-100">
            {recentActivity.map(([company, event, time]) => (
              <div key={`${company}-${event}`} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="font-semibold text-slate-900">{company}</p>
                  <p className="text-sm text-slate-500">{event}</p>
                </div>
                <span className="text-xs font-bold text-slate-400">{time}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-bold text-slate-950">Quick Search</h3>
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <Search size={18} className="text-slate-400" />
            <input className="border-0 bg-transparent p-0 focus:ring-0" placeholder="Search company, material, profile ID" />
          </div>
          <div className="mt-4 space-y-2">
            {materialProfiles.slice(0, 3).map((profile) => (
              <button
                key={profile.id}
                onClick={() => onNavigate("profiles", profile)}
                className="w-full rounded-lg border border-slate-200 bg-white p-3 text-left hover:border-brand-200 hover:bg-brand-50"
              >
                <p className="text-sm font-bold text-slate-900">{profile.material}</p>
                <p className="text-xs text-slate-500">{profile.company}</p>
              </button>
            ))}
          </div>
        </Card>
      </section>
    </Page>
  );
}

function WizardStepIndicator({ step, setStep }) {
  return (
    <div className="grid gap-2 lg:grid-cols-4">
      {wizardSteps.map((label, index) => (
        <button
          key={label}
          onClick={() => setStep(index)}
          className={`rounded-lg border px-3 py-2 text-left text-xs font-bold ${
            step === index ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 bg-white text-slate-500"
          }`}
        >
          <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[11px]">
            {index + 1}
          </span>
          {label}
        </button>
      ))}
    </div>
  );
}

function WizardFieldGrid({ children }) {
  return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{children}</div>;
}

function NewMaterialProfile() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(emptyWizard);
  const [regulatory, setRegulatory] = useState({});
  const [components, setComponents] = useState([
    { name: "Primary component", typical: "", low: "", high: "", unit: "%" }
  ]);
  const [submitted, setSubmitted] = useState(false);

  const riskMessages = useMemo(() => {
    const messages = [];
    if (!form.sds) messages.push("Missing SDS");
    if (Object.values(regulatory).some(Boolean)) messages.push("Regulatory Review Required");
    if (Number(form.chlorine) > 0.8) messages.push("Quality Review Required");
    return messages;
  }, [form.sds, form.chlorine, regulatory]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function addComponent() {
    setComponents((current) => [...current, { name: "", typical: "", low: "", high: "", unit: "%" }]);
  }

  return (
    <Page>
      <SectionHeader
        eyebrow="Customer-facing intake"
        title="New Material Profile"
        description="A guided replacement for the manual Non-Haz Material Profile Word/PDF form."
      />

      {submitted && (
        <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
          Submission received. Internal team would now start Sales Review and account record updates.
        </div>
      )}

      <WizardStepIndicator step={step} setStep={setStep} />

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
        <Card className="p-5">
          <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <p className="text-sm font-bold text-brand-700">Step {step + 1} of 8</p>
              <h3 className="text-xl font-black text-slate-950">{wizardSteps[step]}</h3>
            </div>
          </div>

          {step === 0 && (
            <WizardFieldGrid>
              <Field label="Generator Name" required><TextInput value={form.generatorName} onChange={(v) => update("generatorName", v)} /></Field>
              <Field label="Facility Address" required><TextInput value={form.facilityAddress} onChange={(v) => update("facilityAddress", v)} /></Field>
              <Field label="Province" required><SelectInput value={form.province} onChange={(v) => update("province", v)} options={["Ontario", "Quebec", "Nova Scotia", "Alberta", "British Columbia"]} /></Field>
              <Field label="Postal Code" required><TextInput value={form.postalCode} onChange={(v) => update("postalCode", v)} /></Field>
              <Field label="Technical Contact" required><TextInput value={form.technicalContact} onChange={(v) => update("technicalContact", v)} /></Field>
              <Field label="Phone" required><TextInput value={form.phone} onChange={(v) => update("phone", v)} /></Field>
              <Field label="Email" required><TextInput type="email" value={form.email} onChange={(v) => update("email", v)} /></Field>
            </WizardFieldGrid>
          )}

          {step === 1 && (
            <WizardFieldGrid>
              <Field label="Billing Company" required><TextInput value={form.billingCompany} onChange={(v) => update("billingCompany", v)} /></Field>
              <Field label="Billing Address" required><TextInput value={form.billingAddress} onChange={(v) => update("billingAddress", v)} /></Field>
              <Field label="Billing Contact" required><TextInput value={form.billingContact} onChange={(v) => update("billingContact", v)} /></Field>
              <Field label="Billing Phone" required><TextInput value={form.billingPhone} onChange={(v) => update("billingPhone", v)} /></Field>
              <Field label="Billing Email" required><TextInput type="email" value={form.billingEmail} onChange={(v) => update("billingEmail", v)} /></Field>
            </WizardFieldGrid>
          )}

          {step === 2 && (
            <WizardFieldGrid>
              <Field label="Shipping Name"><TextInput value={form.shippingName} onChange={(v) => update("shippingName", v)} /></Field>
              <Field label="Hazard Class"><TextInput value={form.hazardClass} onChange={(v) => update("hazardClass", v)} /></Field>
              <Field label="UN/NA ID"><TextInput value={form.unId} onChange={(v) => update("unId", v)} /></Field>
              <Field label="Packing Group"><TextInput value={form.packingGroup} onChange={(v) => update("packingGroup", v)} /></Field>
              <Field label="RQ"><SelectInput value={form.rq} onChange={(v) => update("rq", v)} options={["Yes", "No"]} /></Field>
              <Field label="Container Type"><TextInput value={form.containerType} onChange={(v) => update("containerType", v)} /></Field>
              <Field label="Quantity"><TextInput value={form.quantity} onChange={(v) => update("quantity", v)} /></Field>
              <Field label="Frequency"><TextInput value={form.frequency} onChange={(v) => update("frequency", v)} /></Field>
            </WizardFieldGrid>
          )}

          {step === 3 && (
            <WizardFieldGrid>
              <Field label="Material Name" required><TextInput value={form.materialName} onChange={(v) => update("materialName", v)} /></Field>
              <Field label="Process Generating Material" required><TextInput value={form.process} onChange={(v) => update("process", v)} /></Field>
              <Field label="Material Quantity Available" required><TextInput value={form.materialQuantity} onChange={(v) => update("materialQuantity", v)} /></Field>
              <Field label="Odor"><TextInput value={form.odor} onChange={(v) => update("odor", v)} /></Field>
              <Field label="Intended Facility" required><SelectInput value={form.intendedFacility} onChange={(v) => update("intendedFacility", v)} options={["Brookfield", "St-Constant", "Bath", "Exshaw"]} /></Field>
              <Field label="Chlorine % / Quality Risk Field"><TextInput type="number" step="0.01" value={form.chlorine} onChange={(v) => update("chlorine", v)} placeholder="> 0.8 triggers quality review" /></Field>
            </WizardFieldGrid>
          )}

          {step === 4 && (
            <div className="grid gap-3 md:grid-cols-2">
              {regulatoryItems.map((item) => (
                <label key={item} className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                  <span>{item}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(regulatory[item])}
                    onChange={(event) => setRegulatory((current) => ({ ...current, [item]: event.target.checked }))}
                    className="h-4 w-4"
                  />
                </label>
              ))}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-3">
              {components.map((component, index) => (
                <div key={index} className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 md:grid-cols-5">
                  {["name", "typical", "low", "high", "unit"].map((field) => (
                    <TextInput
                      key={field}
                      value={component[field]}
                      onChange={(value) => setComponents((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, [field]: value } : row))}
                      placeholder={{ name: "Component Name", typical: "Typical %", low: "Low %", high: "High %", unit: "Unit" }[field]}
                    />
                  ))}
                </div>
              ))}
              <Button type="button" variant="secondary" onClick={addComponent}><Plus size={17} /> Add Component Row</Button>
            </div>
          )}

          {step === 6 && (
            <WizardFieldGrid>
              {physicalFields.map(([label, field]) => (
                <Field key={field} label={label}><TextInput value={form[field]} onChange={(value) => update(field, value)} placeholder={label} /></Field>
              ))}
              <Field label="Heated on Arrival"><SelectInput value={form.heatedOnArrival} onChange={(value) => update("heatedOnArrival", value)} options={["Yes", "No"]} /></Field>
            </WizardFieldGrid>
          )}

          {step === 7 && (
            <div className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  ["sds", "SDS"],
                  ["labReport", "Lab Report"],
                  ["photos", "Photos"],
                  ["compositionAttachment", "Material Composition Attachment"]
                ].map(([field, label]) => (
                  <label key={field} className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4">
                    <span className="mb-3 flex items-center gap-2 font-bold text-slate-800"><UploadCloud size={18} /> Document: {label}</span>
                    <input type="text" value={form[field]} onChange={(event) => update(field, event.target.value)} placeholder={`${label}.pdf`} />
                  </label>
                ))}
              </div>
              <label className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4">
                <input type="checkbox" checked={form.certification} onChange={(event) => update("certification", event.target.checked)} className="mt-1 h-4 w-4" />
                <span>I certify the information is accurate to the best of my knowledge.</span>
              </label>
              <Field label="Digital Signature" required><TextInput value={form.signature} onChange={(v) => update("signature", v)} placeholder="Type full name" /></Field>
            </div>
          )}

          <div className="mt-6 flex justify-between border-t border-slate-200 pt-5">
            <Button variant="secondary" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>Back</Button>
            {step < wizardSteps.length - 1 ? (
              <Button onClick={() => setStep((s) => Math.min(wizardSteps.length - 1, s + 1))}>Next Step</Button>
            ) : (
              <Button onClick={() => setSubmitted(true)}><Send size={17} /> Submit Profile</Button>
            )}
          </div>
        </Card>

        <RiskPanel riskMessages={riskMessages} />
      </div>
    </Page>
  );
}

function RiskPanel({ riskMessages }) {
  return (
    <aside className="space-y-4">
      <Card className="p-5">
        <h3 className="flex items-center gap-2 font-black text-slate-950"><ShieldAlert size={19} className="text-brand-600" /> Intake Validation</h3>
        <div className="mt-4 space-y-3">
          {riskMessages.length === 0 ? (
            <div className="flex gap-3 rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
              <CheckCircle2 size={18} /> No major flags in current step data.
            </div>
          ) : (
            riskMessages.map((message) => (
              <div key={message} className="flex gap-3 rounded-lg bg-amber-50 p-3 text-sm font-bold text-amber-800">
                <AlertTriangle size={18} /> {message}
              </div>
            ))
          )}
        </div>
      </Card>
      <AIAssistantPanel compact />
    </aside>
  );
}

function Dashboard({ onSelectProfile }) {
  return (
    <Page>
      <SectionHeader eyebrow="Internal operations" title="Internal Dashboard" description="Status, risk flags, and next actions for Sales, Lab, and Plant teams." />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map(([label, value], index) => <KpiCard key={label} label={label} value={value} tone={index === 6 ? "green" : index === 7 ? "red" : "blue"} />)}
      </section>
      <ProfileTable profiles={materialProfiles} onSelectProfile={onSelectProfile} className="mt-6" />
    </Page>
  );
}

function ProfileTable({ profiles, onSelectProfile, className = "" }) {
  return (
    <Card className={`overflow-hidden ${className}`}>
      <div className="border-b border-slate-200 px-5 py-4">
        <h3 className="font-black text-slate-950">Material Profile Queue</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {["Company", "Material", "Volume", "Facility", "Status", "Risk Flag", "Last Updated", "Action"].map((head) => <th key={head} className="px-5 py-3 font-black">{head}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {profiles.map((profile) => (
              <tr key={profile.id} className="hover:bg-brand-50/50">
                <td className="px-5 py-4 font-bold text-slate-900">{profile.company}</td>
                <td className="px-5 py-4">{profile.material}</td>
                <td className="px-5 py-4">{profile.volume}</td>
                <td className="px-5 py-4">{profile.facility}</td>
                <td className="px-5 py-4"><StatusBadge status={profile.status} /></td>
                <td className="px-5 py-4"><RiskBadge risk={profile.risk} /></td>
                <td className="px-5 py-4">{profile.lastUpdated}</td>
                <td className="px-5 py-4"><Button variant="secondary" onClick={() => onSelectProfile(profile)}>Open</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function RiskBadge({ risk }) {
  const color = risk === "Low" ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : risk === "Missing SDS" ? "bg-red-50 text-red-700 ring-red-200" : "bg-amber-50 text-amber-700 ring-amber-200";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${color}`}>{risk}</span>;
}

function Companies({ onSelectCompany }) {
  return (
    <Page>
      <SectionHeader eyebrow="Customer master data" title="Companies" description="Customer accounts that generate material profiles." />
      <Card className="overflow-hidden">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {["Company Name", "Province", "Technical Contact", "Email", "Profiles", "Status", "Last Updated"].map((head) => <th key={head} className="px-5 py-3 font-black">{head}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {companies.map((company) => (
              <tr key={company.id} onClick={() => onSelectCompany(company)} className="cursor-pointer hover:bg-brand-50/60">
                <td className="px-5 py-4 font-black text-slate-950">{company.name}</td>
                <td className="px-5 py-4">{company.province}</td>
                <td className="px-5 py-4">{company.contact}</td>
                <td className="px-5 py-4 text-brand-700">{company.email}</td>
                <td className="px-5 py-4">{company.profiles}</td>
                <td className="px-5 py-4"><StatusBadge status={company.status} /></td>
                <td className="px-5 py-4">{company.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </Page>
  );
}

function CompanyDetail({ company, onBack, onSelectProfile }) {
  const profiles = materialProfiles.filter((profile) => profile.company === company.name);
  return (
    <Page>
      <Button variant="secondary" onClick={onBack}>Back to Companies</Button>
      <Card className="mt-4 p-6">
        <p className="text-sm font-bold text-brand-700">{company.id}</p>
        <h2 className="mt-1 text-2xl font-black">{company.name}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          <Info label="Province" value={company.province} />
          <Info label="Technical Contact" value={company.contact} />
          <Info label="Email" value={company.email} />
          <Info label="Status" value={company.status} />
        </div>
      </Card>
      <ProfileTable profiles={profiles.length ? profiles : materialProfiles.slice(0, 1)} onSelectProfile={onSelectProfile} className="mt-5" />
    </Page>
  );
}

function Profiles({ selected, onSelectProfile }) {
  return selected ? <MaterialProfileDetail profile={selected} /> : (
    <Page>
      <SectionHeader eyebrow="Profile library" title="Material Profiles" description="Clickable records with tabbed detail pages." />
      <ProfileTable profiles={materialProfiles} onSelectProfile={onSelectProfile} />
    </Page>
  );
}

function MaterialProfileDetail({ profile }) {
  const [tab, setTab] = useState("Overview");
  const tabs = ["Overview", "Shipping", "Regulatory", "Composition", "Physical Characteristics", "Documents", "Lab Results", "Workflow", "History"];

  return (
    <Page>
      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div>
          <Card className="p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="text-sm font-bold text-brand-700">{profile.id}</p>
                <h2 className="mt-1 text-2xl font-black text-slate-950">{profile.material}</h2>
                <p className="mt-1 text-slate-600">{profile.company} · {profile.facility}</p>
              </div>
              <div className="flex gap-2">
                <StatusBadge status={profile.status} />
                <RiskBadge risk={profile.risk} />
              </div>
            </div>
          </Card>

          <div className="mt-5 overflow-x-auto border-b border-slate-200">
            <div className="flex min-w-max gap-1">
              {tabs.map((item) => (
                <button key={item} onClick={() => setTab(item)} className={`px-3 py-2 text-sm font-bold ${tab === item ? "border-b-2 border-brand-600 text-brand-700" : "text-slate-500"}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <Card className="mt-5 p-5">
            <DetailTab profile={profile} tab={tab} />
          </Card>
        </div>

        <AIAssistantPanel profile={profile} />
      </div>
    </Page>
  );
}

function DetailTab({ profile, tab }) {
  if (tab === "Overview") {
    return <InfoGrid rows={[["Company", profile.company], ["Material", profile.material], ["Annual Volume", profile.volume], ["Facility", profile.facility], ["Status", profile.status], ["Risk Flag", profile.riskFlag]]} />;
  }
  if (tab === "Shipping") return <InfoGrid rows={Object.entries(profile.shipping)} />;
  if (tab === "Regulatory") return profile.regulatory.length ? <List items={profile.regulatory} icon={ShieldAlert} /> : <Empty text="No regulatory exclusions selected." />;
  if (tab === "Composition") return <DataTable headers={["Component", "Typical %", "Low %", "High %", "Unit"]} rows={profile.composition} />;
  if (tab === "Physical Characteristics") return <InfoGrid rows={Object.entries(profile.physical)} />;
  if (tab === "Documents") return <DataTable headers={["Document", "Status", "File"]} rows={profile.documents} />;
  if (tab === "Lab Results") return <InfoGrid rows={Object.entries(profile.lab)} />;
  if (tab === "Workflow") return <WorkflowStrip current={profile.status} />;
  return <DataTable headers={["Date", "Status", "Note"]} rows={profile.history} />;
}

function InfoGrid({ rows }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {rows.map(([label, value]) => <Info key={label} label={label} value={value} />)}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      <p className="text-xs font-black uppercase text-slate-500">{label}</p>
      <p className="mt-1 font-semibold text-slate-900">{value || "-"}</p>
    </div>
  );
}

function DataTable({ headers, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>{headers.map((header) => <th key={header} className="px-4 py-3">{header}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex} className="px-4 py-3">{cell}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

function List({ items, icon: Icon }) {
  return <div className="space-y-2">{items.map((item) => <div key={item} className="flex gap-2 rounded-lg bg-amber-50 p-3 font-semibold text-amber-800"><Icon size={18} />{item}</div>)}</div>;
}

function Empty({ text }) {
  return <p className="rounded-lg bg-slate-50 p-4 text-sm font-semibold text-slate-500">{text}</p>;
}

function WorkflowStrip({ current }) {
  const steps = ["Submitted", "Sales Review", "Waiting Sample", "Lab Review", "Plant Approval", "Approved"];
  const currentIndex = Math.max(0, steps.indexOf(current));
  return (
    <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
      {steps.map((step, index) => (
        <div key={step} className={`rounded-lg border p-4 ${index <= currentIndex || current === "Approved" ? "border-brand-200 bg-brand-50" : "border-slate-200 bg-white"}`}>
          <CheckCircle2 size={20} className={index <= currentIndex || current === "Approved" ? "text-brand-600" : "text-slate-300"} />
          <p className="mt-3 text-sm font-bold">{step}</p>
        </div>
      ))}
    </div>
  );
}

function Approvals({ onSelectProfile }) {
  const grouped = workflowColumns.map((column) => ({
    column,
    items: materialProfiles.filter((profile) => {
      if (column === "Waiting Sample") return profile.status === "More Info Needed";
      return profile.status === column || (column === "Submitted" && profile.status === "Pending Review");
    })
  }));

  return (
    <Page>
      <SectionHeader eyebrow="Review board" title="Approvals Kanban" description="Approval board for Sales, Lab, and Plant teams." />
      <div className="grid gap-4 xl:grid-cols-7">
        {grouped.map(({ column, items }) => (
          <Card key={column} className="min-h-72 p-3">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-800">{column}</h3>
              <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-500">{items.length}</span>
            </div>
            <div className="space-y-3">
              {items.map((profile) => (
                <button key={profile.id} onClick={() => onSelectProfile(profile)} className="w-full rounded-lg border border-slate-200 bg-white p-3 text-left shadow-sm hover:border-brand-200">
                  <p className="font-bold text-slate-950">{profile.material}</p>
                  <p className="mt-1 text-xs text-slate-500">{profile.company}</p>
                  <div className="mt-3"><RiskBadge risk={profile.risk} /></div>
                </button>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Page>
  );
}

function Reports() {
  return (
    <Page>
      <SectionHeader eyebrow="Reporting" title="Reports" description="Reporting cards for intake performance and risk visibility." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5">
          <FileCheck2 className="text-brand-600" />
          <h3 className="mt-4 font-black">Profile Completion</h3>
          <p className="mt-2 text-sm text-slate-600">82% of submitted profiles have all required customer fields.</p>
        </Card>
        <Card className="p-5">
          <FileSearch className="text-brand-600" />
          <h3 className="mt-4 font-black">Common Missing Items</h3>
          <p className="mt-2 text-sm text-slate-600">SDS, photos, composition attachment, plant unloading details.</p>
        </Card>
        <Card className="p-5">
          <Mail className="text-brand-600" />
          <h3 className="mt-4 font-black">Sales Follow-up</h3>
          <p className="mt-2 text-sm text-slate-600">6 reminder emails would be drafted this week.</p>
        </Card>
      </div>
    </Page>
  );
}

function AIAssistantPanel({ profile, compact = false }) {
  const [response, setResponse] = useState("Select an assistant action to preview response text.");
  return (
    <Card className="p-5">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-brand-50 p-2 text-brand-700"><Bot size={20} /></div>
        <div>
          <h3 className="font-black text-slate-950">AI Assistant</h3>
          <p className="text-xs font-semibold text-slate-500">AI supports human review only. AI does not approve or reject materials.</p>
        </div>
      </div>
      <div className="mt-4 grid gap-2">
        {Object.keys(aiResponses).map((label) => (
          <button key={label} onClick={() => setResponse(profile ? `${label}: ${aiResponses[label]}` : aiResponses[label])} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:border-brand-200 hover:bg-brand-50">
            {label}
          </button>
        ))}
      </div>
      {!compact && (
        <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-700">
          {response}
        </div>
      )}
    </Card>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [companyDetail, setCompanyDetail] = useState(null);

  function navigate(nextPage, profile) {
    setPage(nextPage);
    if (profile) setSelectedProfile(profile);
    if (!profile && nextPage === "profiles") setSelectedProfile(null);
    if (nextPage !== "companies") setCompanyDetail(null);
  }

  function openProfile(profile) {
    setSelectedProfile(profile);
    setPage("profiles");
  }

  let content;
  if (page === "home") content = <Home onNavigate={navigate} />;
  if (page === "new") content = <NewMaterialProfile />;
  if (page === "dashboard") content = <Dashboard onSelectProfile={openProfile} />;
  if (page === "companies") content = companyDetail ? <CompanyDetail company={companyDetail} onBack={() => setCompanyDetail(null)} onSelectProfile={openProfile} /> : <Companies onSelectCompany={setCompanyDetail} />;
  if (page === "profiles") content = <Profiles selected={selectedProfile} onSelectProfile={openProfile} />;
  if (page === "approvals") content = <Approvals onSelectProfile={openProfile} />;
  if (page === "reports") content = <Reports />;

  return <AppShell page={page} onNavigate={(target) => navigate(target)}>{content}</AppShell>;
}
