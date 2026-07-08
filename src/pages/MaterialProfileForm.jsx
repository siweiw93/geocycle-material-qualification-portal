import { AlertTriangle, FileUp, Save, Send } from "../components/Icons.jsx";
import React, { useState } from "react";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import { Field, SelectInput, TextInput } from "../components/Field.jsx";
import { chlorineWarning, validateMaterialProfile } from "../lib/validation.js";

const initialForm = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  address: "",
  materialName: "",
  materialType: "",
  annualVolume: "",
  monthlyVolume: "",
  physicalState: "",
  plant: "",
  heatValue: "",
  moisture: "",
  ash: "",
  chlorine: "",
  sulfur: "",
  notes: "",
  sds: "",
  labReport: "",
  photos: "",
  consent: false
};

const materialTypes = ["Shingles", "Plastics", "Biomass", "Seeds", "Tires", "Solvents", "Other"];
const physicalStates = ["Solid", "Liquid", "Powder", "Mixed"];
const plants = ["Brookfield", "Bath", "St-Constant", "Mississauga", "Other"];

export default function MaterialProfileForm({ onSubmit }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const warning = chlorineWarning(form.chlorine);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateMaterialProfile(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSubmit(form);
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Customer Portal</p>
        <h1 className="mt-1 text-3xl font-black text-slate-950">Customer Material Profile Form</h1>
        <p className="mt-2 max-w-3xl text-slate-600">
          A guided digital intake form with validation, document collection, and Salesforce-ready structured data.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="p-5">
          <h2 className="mb-5 text-xl font-bold text-slate-900">Company Information</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Company Name" required error={errors.companyName}>
              <TextInput value={form.companyName} onChange={(value) => updateField("companyName", value)} placeholder="Company name" />
            </Field>
            <Field label="Contact Name" required error={errors.contactName}>
              <TextInput value={form.contactName} onChange={(value) => updateField("contactName", value)} placeholder="Primary contact" />
            </Field>
            <Field label="Email" required error={errors.email}>
              <TextInput type="email" value={form.email} onChange={(value) => updateField("email", value)} placeholder="name@company.com" />
            </Field>
            <Field label="Phone" required error={errors.phone}>
              <TextInput value={form.phone} onChange={(value) => updateField("phone", value)} placeholder="Phone number" />
            </Field>
            <Field label="Address" required error={errors.address} className="md:col-span-2">
              <TextInput value={form.address} onChange={(value) => updateField("address", value)} placeholder="Street, city, province, postal code" />
            </Field>
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-5 text-xl font-bold text-slate-900">Material Information</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Field label="Material Name" required error={errors.materialName}>
              <TextInput value={form.materialName} onChange={(value) => updateField("materialName", value)} placeholder="Material name" />
            </Field>
            <Field label="Material Type" required error={errors.materialType}>
              <SelectInput value={form.materialType} onChange={(value) => updateField("materialType", value)} options={materialTypes} />
            </Field>
            <Field label="Annual Volume" required error={errors.annualVolume}>
              <TextInput type="number" value={form.annualVolume} onChange={(value) => updateField("annualVolume", value)} placeholder="Tonnes/year" />
            </Field>
            <Field label="Monthly Volume" required error={errors.monthlyVolume}>
              <TextInput type="number" value={form.monthlyVolume} onChange={(value) => updateField("monthlyVolume", value)} placeholder="Tonnes/month" />
            </Field>
            <Field label="Physical State" required error={errors.physicalState}>
              <SelectInput value={form.physicalState} onChange={(value) => updateField("physicalState", value)} options={physicalStates} />
            </Field>
            <Field label="Intended Plant" required error={errors.plant}>
              <SelectInput value={form.plant} onChange={(value) => updateField("plant", value)} options={plants} />
            </Field>
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-5 text-xl font-bold text-slate-900">Quality / Chemistry Information</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <Field label="Heat Value" required error={errors.heatValue}>
              <TextInput type="number" value={form.heatValue} onChange={(value) => updateField("heatValue", value)} placeholder="MJ/kg" />
            </Field>
            <Field label="Moisture %" required error={errors.moisture}>
              <TextInput type="number" value={form.moisture} onChange={(value) => updateField("moisture", value)} placeholder="%" />
            </Field>
            <Field label="Ash %" required error={errors.ash}>
              <TextInput type="number" value={form.ash} onChange={(value) => updateField("ash", value)} placeholder="%" />
            </Field>
            <Field label="Chlorine %" required error={errors.chlorine}>
              <TextInput type="number" step="0.01" value={form.chlorine} onChange={(value) => updateField("chlorine", value)} placeholder="%" />
            </Field>
            <Field label="Sulfur %" required error={errors.sulfur}>
              <TextInput type="number" step="0.01" value={form.sulfur} onChange={(value) => updateField("sulfur", value)} placeholder="%" />
            </Field>
            <Field label="Notes" className="md:col-span-2 lg:col-span-5">
              <textarea value={form.notes} onChange={(event) => updateField("notes", event.target.value)} rows="4" placeholder="Special handling, known contaminants, operational notes, or quality concerns." />
            </Field>
          </div>

          {warning && (
            <div className="mt-4 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
              <AlertTriangle className="mt-0.5 shrink-0" size={18} />
              <p className="text-sm font-bold">{warning}</p>
            </div>
          )}
        </Card>

        <Card className="p-5">
          <h2 className="mb-5 text-xl font-bold text-slate-900">Documents</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["sds", "Upload SDS"],
              ["labReport", "Upload Lab Report"],
              ["photos", "Upload Photos"]
            ].map(([field, label]) => (
              <div key={field} className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
                <div className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                  <FileUp size={18} className="text-brand-600" />
                  {label}
                </div>
                <input
                  type="file"
                  onChange={(event) => updateField(field, event.target.files?.[0]?.name ?? "")}
                  className="cursor-pointer bg-white"
                />
                {form[field] && <p className="mt-2 text-sm font-semibold text-brand-700">{form[field]}</p>}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(event) => updateField("consent", event.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300"
            />
            <span className="text-sm font-semibold text-slate-700">
              I confirm that the information provided is accurate to the best of my knowledge.
            </span>
          </label>
          {errors.consent && <p className="mt-2 text-sm font-medium text-red-600">{errors.consent}</p>}

          <div className="mt-5 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
            <Button type="button" variant="secondary">
              <Save size={17} />
              Save Draft
            </Button>
            <Button type="submit">
              <Send size={17} />
              Submit Material Profile
            </Button>
          </div>
        </Card>
      </form>
    </main>
  );
}
