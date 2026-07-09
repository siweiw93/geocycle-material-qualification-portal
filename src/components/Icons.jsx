import React from "react";

function IconBase({ children, size = 20, className = "", ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function AlertTriangle(props) {
  return <IconBase {...props}><path d="M12 3 2 21h20L12 3Z" /><path d="M12 9v5" /><path d="M12 17h.01" /></IconBase>;
}

export function ArrowRight(props) {
  return <IconBase {...props}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></IconBase>;
}

export function BarChart3(props) {
  return <IconBase {...props}><path d="M4 20V10" /><path d="M12 20V4" /><path d="M20 20v-7" /></IconBase>;
}

export function Bot(props) {
  return <IconBase {...props}><rect x="5" y="8" width="14" height="10" rx="2" /><path d="M12 8V4" /><path d="M9 13h.01" /><path d="M15 13h.01" /><path d="M9 18v2h6v-2" /></IconBase>;
}

export function Building2(props) {
  return <IconBase {...props}><path d="M6 22V3h12v19" /><path d="M9 7h1" /><path d="M14 7h1" /><path d="M9 11h1" /><path d="M14 11h1" /><path d="M9 15h1" /><path d="M14 15h1" /><path d="M4 22h16" /></IconBase>;
}

export function CheckCircle2(props) {
  return <IconBase {...props}><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></IconBase>;
}

export function ClipboardCheck(props) {
  return <IconBase {...props}><rect x="6" y="4" width="12" height="17" rx="2" /><path d="M9 4h6" /><path d="m9 13 2 2 4-5" /></IconBase>;
}

export function ClipboardList(props) {
  return <IconBase {...props}><rect x="6" y="4" width="12" height="17" rx="2" /><path d="M9 4h6" /><path d="M9 11h6" /><path d="M9 15h6" /></IconBase>;
}

export function FileCheck2(props) {
  return <IconBase {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="m9 15 2 2 4-5" /></IconBase>;
}

export function FilePlus2(props) {
  return <IconBase {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M12 18v-6" /><path d="M9 15h6" /></IconBase>;
}

export function FileUp(props) {
  return <IconBase {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M12 18v-6" /><path d="m9 15 3-3 3 3" /></IconBase>;
}

export function FileSearch(props) {
  return <IconBase {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><circle cx="11" cy="15" r="2" /><path d="m13 17 2 2" /></IconBase>;
}

export function FileText(props) {
  return <IconBase {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M8 13h8" /><path d="M8 17h6" /></IconBase>;
}

export function Files(props) {
  return <IconBase {...props}><path d="M16 2H8a2 2 0 0 0-2 2v14" /><path d="M8 6h10a2 2 0 0 1 2 2v12H8Z" /></IconBase>;
}

export function Circle(props) {
  return <IconBase {...props}><circle cx="12" cy="12" r="9" /></IconBase>;
}

export function Database(props) {
  return <IconBase {...props}><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></IconBase>;
}

export function Eye(props) {
  return <IconBase {...props}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></IconBase>;
}

export function Filter(props) {
  return <IconBase {...props}><path d="M4 5h16" /><path d="M7 12h10" /><path d="M10 19h4" /></IconBase>;
}

export function FlaskConical(props) {
  return <IconBase {...props}><path d="M10 2v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3L14 8V2" /><path d="M8 2h8" /><path d="M7 16h10" /></IconBase>;
}

export function Home(props) {
  return <IconBase {...props}><path d="m3 11 9-8 9 8" /><path d="M5 10v11h14V10" /><path d="M10 21v-6h4v6" /></IconBase>;
}

export function LineChart(props) {
  return <IconBase {...props}><path d="M4 19V5" /><path d="M4 19h16" /><path d="m7 15 4-4 3 3 5-7" /></IconBase>;
}

export function Mail(props) {
  return <IconBase {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></IconBase>;
}

export function Megaphone(props) {
  return <IconBase {...props}><path d="M3 11v2a2 2 0 0 0 2 2h3l8 4V5l-8 4H5a2 2 0 0 0-2 2Z" /><path d="M8 15v4" /></IconBase>;
}

export function Plus(props) {
  return <IconBase {...props}><path d="M12 5v14" /><path d="M5 12h14" /></IconBase>;
}

export function Recycle(props) {
  return <IconBase {...props}><path d="m7 19-3-5 3-5" /><path d="M4 14h8" /><path d="m17 5 3 5-3 5" /><path d="M20 10h-8" /><path d="m8 5 4-2 4 2" /></IconBase>;
}

export function Search(props) {
  return <IconBase {...props}><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></IconBase>;
}

export function SearchCheck(props) {
  return <IconBase {...props}><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /><path d="m8 11 2 2 4-5" /></IconBase>;
}

export function Save(props) {
  return <IconBase {...props}><path d="M5 3h12l2 2v16H5Z" /><path d="M8 3v6h8V3" /><path d="M8 21v-7h8v7" /></IconBase>;
}

export function Send(props) {
  return <IconBase {...props}><path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" /></IconBase>;
}

export function Sparkles(props) {
  return <IconBase {...props}><path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" /><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z" /><path d="m5 14 .8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8L5 14Z" /></IconBase>;
}

export function ShieldAlert(props) {
  return <IconBase {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="M12 8v5" /><path d="M12 16h.01" /></IconBase>;
}

export function UploadCloud(props) {
  return <IconBase {...props}><path d="M16 16h2a4 4 0 0 0 0-8 6 6 0 0 0-11-2A5 5 0 0 0 6 16h2" /><path d="M12 12v9" /><path d="m8 16 4-4 4 4" /></IconBase>;
}

export function WandSparkles(props) {
  return <IconBase {...props}><path d="m4 20 10-10" /><path d="m14 4 6 6" /><path d="m12 6 6 6" /><path d="M5 5h.01" /><path d="M19 19h.01" /></IconBase>;
}

export function Workflow(props) {
  return <IconBase {...props}><rect x="3" y="4" width="6" height="6" rx="1" /><rect x="15" y="14" width="6" height="6" rx="1" /><path d="M9 7h4a4 4 0 0 1 4 4v3" /><path d="m14 11 3 3 3-3" /></IconBase>;
}

export function XCircle(props) {
  return <IconBase {...props}><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6" /><path d="m15 9-6 6" /></IconBase>;
}
