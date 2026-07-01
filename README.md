# Geocycle Material Qualification Portal

A clean React + Tailwind CSS MVP prototype for replacing the PDF-based Material Profile process with a digital customer intake and internal review workflow.

## What This Prototype Shows

- Landing page for the Material Qualification Portal
- Customer Material Profile form with validation
- Email format validation
- High chlorine warning when chlorine is above `0.8`
- Document upload fields for SDS, lab report, and photos
- Internal dashboard with profile queue and status cards
- Material detail page with company, material, quality, documents, timeline, and approval actions
- Mock AI Assistant panel with practical enterprise use cases
- Mock data only, no backend required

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

This prototype should not replace Salesforce. In a production architecture, Salesforce should remain the CRM and system of record. The portal should capture structured material profile data, validate customer submissions, manage SDS/lab documents, route approvals, and sync approved records back to Salesforce through Salesforce APIs, Salesforce Flow, MuleSoft, Power Automate, or another IT-approved integration layer.

Best enterprise implementation options:

- Salesforce-native: Experience Cloud, Salesforce Flow, custom Material Profile objects, Salesforce Files, approvals, dashboards.
- Microsoft enterprise alternative: Power Pages or Power Apps, Dataverse, Power Automate, Power BI, and Salesforce connector.

The MVP should prove workflow value first: fewer PDFs, less manual Salesforce entry, searchable material data, better reminders, and clearer Sales/Lab/Plant approval status.
