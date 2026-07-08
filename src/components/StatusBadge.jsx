import React from "react";

const styles = {
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Submitted: "bg-sky-50 text-sky-700 ring-sky-200",
  "Pending Review": "bg-amber-50 text-amber-700 ring-amber-200",
  "Sales Review": "bg-blue-50 text-blue-700 ring-blue-200",
  "Waiting Sample": "bg-orange-50 text-orange-700 ring-orange-200",
  "Waiting for Sample": "bg-orange-50 text-orange-700 ring-orange-200",
  "Lab Review": "bg-indigo-50 text-indigo-700 ring-indigo-200",
  "Plant Approval": "bg-violet-50 text-violet-700 ring-violet-200",
  "More Info Needed": "bg-red-50 text-red-700 ring-red-200",
  "Needs Info": "bg-red-50 text-red-700 ring-red-200",
  "In Review": "bg-blue-50 text-blue-700 ring-blue-200",
  Rejected: "bg-slate-100 text-slate-700 ring-slate-200",
  Default: "bg-slate-100 text-slate-700 ring-slate-200"
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${styles[status] ?? styles.Default}`}>
      {status}
    </span>
  );
}
