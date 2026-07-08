# Geocycle Customer Material Intake Portal

A clickable React + Tailwind CSS enterprise portal concept. It shows how Geocycle could replace a Word/PDF Non-Haz Material Profile form with a guided customer intake portal and an internal Sales/Lab/Plant review workflow.

This front-end concept uses sample data only. It has no backend, no real database, no real AI approvals, and no Salesforce integration.

## What This Portal Shows

- Left sidebar navigation for Home, New Material Profile, Dashboard, Companies, Material Profiles, Approvals, and Reports.
- Customer-facing 8-step Material Profile wizard with required fields, document upload fields, composition rows, and validation flags.
- Internal dashboard with KPI cards and a profile review queue.
- Companies table with clickable company detail pages.
- Material profile detail page with tabs for overview, shipping, regulatory, composition, physical characteristics, documents, lab results, workflow, and history.
- Approvals Kanban board across Submitted, Sales Review, Waiting Sample, Lab Review, Plant Approval, Approved, and Rejected.
- AI Assistant panel for summary, missing information, risk flagging, reminder email drafting, and segment suggestions.
- Sample profile data for Black Rock, REM Group, Seed Canada Partner, and WeWorld Waste.

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Build

```bash
npm run build
```

## Deploy

This repository is prepared for GitHub Pages static hosting. The current deployment can be published from the generated `dist` folder to a `gh-pages` branch.

```bash
npm run build
git subtree push --prefix dist origin gh-pages
```

In an enterprise production setup, this can later be replaced with an IT-approved CI/CD pipeline.

## Recommended Enterprise Direction

This portal should not replace Salesforce. In a production architecture, Salesforce should remain the CRM and system of record. The portal should capture structured material profile data, validate customer submissions, manage SDS/lab documents, route approvals, and sync approved records back to Salesforce through Salesforce APIs, Salesforce Flow, MuleSoft, Power Automate, or another IT-approved integration layer.

Best enterprise implementation options:

- Salesforce-native: Experience Cloud, Salesforce Flow, custom Material Profile objects, Salesforce Files, approvals, dashboards.
- Microsoft enterprise alternative: Power Pages or Power Apps, Dataverse, Power Automate, Power BI, and Salesforce connector.

The MVP should prove workflow value first: fewer PDFs, less manual Salesforce entry, searchable material data, better reminders, and clearer Sales/Lab/Plant approval status.
