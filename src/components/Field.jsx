import React from "react";

export function Field({ label, error, children, required = false, className = "" }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label>
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
      {children}
      {error && <p className="text-sm font-medium text-red-600">{error}</p>}
    </div>
  );
}

export function TextInput({ value, onChange, ...props }) {
  return <input value={value} onChange={(event) => onChange(event.target.value)} {...props} />;
}

export function SelectInput({ value, onChange, options, placeholder = "Select one", ...props }) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)} {...props}>
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
