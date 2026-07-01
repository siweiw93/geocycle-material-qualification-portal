import React from "react";

const styles = {
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "Pending Review": "bg-amber-50 text-amber-700 ring-amber-200",
  "Lab Review": "bg-indigo-50 text-indigo-700 ring-indigo-200",
  "More Info Needed": "bg-red-50 text-red-700 ring-red-200",
  Rejected: "bg-slate-100 text-slate-700 ring-slate-200"
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${styles[status] ?? styles.Rejected}`}>
      {status}
    </span>
  );
}
