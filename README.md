# Welcome to the Integrating With HubSpot I: Foundations Practicum

This repository is for the **Integrating With HubSpot I: Foundations** course practicum.

**HubSpot developer test account custom objects URL:** https://app.hubspot.com/contacts/YOUR_PORTAL_ID/objects/YOUR_CUSTOM_OBJECT_TYPE_ID/views/all/list

## Setup & Usage

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the app with your HubSpot Private App token passed via environment variable (do **not** commit your token to the repository):
   ```bash
   PRIVATE_APP_ACCESS="your-private-app-token" node index.js
   ```
3. Open `http://localhost:3000` in your browser.
