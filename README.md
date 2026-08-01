# SMART on FHIR Health Summary

This workspace contains a starter SMART on FHIR web app that renders a patient's health summary for the last 6 months.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local Vite URL in your browser.

## What it includes

- A patient header with demographics
- Active conditions, medications, recent vitals, labs, and encounter history
- A simple scaffold ready to connect to a real SMART on FHIR launch context

## Next steps

Replace the sample data in the app with live FHIR resources fetched from a real FHIR server and add OAuth-based SMART launch support.
