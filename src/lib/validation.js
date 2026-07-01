const requiredFields = [
  "companyName",
  "contactName",
  "email",
  "phone",
  "address",
  "materialName",
  "materialType",
  "annualVolume",
  "monthlyVolume",
  "physicalState",
  "plant",
  "heatValue",
  "moisture",
  "ash",
  "chlorine",
  "sulfur"
];

const labels = {
  companyName: "Company Name",
  contactName: "Contact Name",
  email: "Email",
  phone: "Phone",
  address: "Address",
  materialName: "Material Name",
  materialType: "Material Type",
  annualVolume: "Annual Volume",
  monthlyVolume: "Monthly Volume",
  physicalState: "Physical State",
  plant: "Intended Plant",
  heatValue: "Heat Value",
  moisture: "Moisture %",
  ash: "Ash %",
  chlorine: "Chlorine %",
  sulfur: "Sulfur %"
};

export function validateMaterialProfile(form) {
  const errors = {};

  requiredFields.forEach((field) => {
    if (!String(form[field] ?? "").trim()) {
      errors[field] = `${labels[field]} is required.`;
    }
  });

  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.consent) {
    errors.consent = "Customer confirmation is required before submission.";
  }

  return errors;
}

export function chlorineWarning(value) {
  const numericValue = Number(value);
  return Number.isFinite(numericValue) && numericValue > 0.8
    ? "High chlorine level — review required."
    : "";
}
