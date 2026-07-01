import React, { useState } from "react";
import AppShell from "./components/AppShell.jsx";
import { materialProfiles } from "./data/mockData.js";
import Dashboard from "./pages/Dashboard.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import MaterialDetail from "./pages/MaterialDetail.jsx";
import MaterialProfileForm from "./pages/MaterialProfileForm.jsx";

export default function App() {
  const [page, setPage] = useState("landing");
  const [selectedProfile, setSelectedProfile] = useState(materialProfiles[0]);

  // This keeps the prototype backend-free while still showing the expected post-submit workflow.
  function handleSubmit(form) {
    const submittedProfile = {
      id: "MP-DRAFT",
      company: form.companyName,
      contact: form.contactName,
      email: form.email,
      phone: form.phone,
      address: form.address,
      material: form.materialName,
      materialType: form.materialType,
      annualVolume: `${form.annualVolume} tonnes`,
      monthlyVolume: `${form.monthlyVolume} tonnes`,
      physicalState: form.physicalState,
      plant: form.plant,
      heatValue: `${form.heatValue} MJ/kg`,
      moisture: `${form.moisture}%`,
      ash: `${form.ash}%`,
      chlorine: `${form.chlorine}%`,
      sulfur: `${form.sulfur}%`,
      notes: form.notes || "No additional notes provided.",
      status: "Pending Review",
      updated: new Date().toISOString().slice(0, 10),
      documents: [form.sds || "SDS not uploaded", form.labReport || "Lab report not uploaded", form.photos || "Photos not uploaded"]
    };

    setSelectedProfile(submittedProfile);
    setPage("detail");
  }

  return (
    <AppShell page={page} onNavigate={setPage}>
      {page === "landing" && <LandingPage onNavigate={setPage} />}
      {page === "form" && <MaterialProfileForm onSubmit={handleSubmit} />}
      {page === "dashboard" && <Dashboard onNavigate={setPage} onSelectProfile={setSelectedProfile} />}
      {page === "detail" && <MaterialDetail profile={selectedProfile} />}
    </AppShell>
  );
}
