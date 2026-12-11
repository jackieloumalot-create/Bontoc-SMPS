# Secure Municipal Printing System (SMPS)

React + Vite front-end for the proposed Municipality of Bontoc printing service.

## Run locally

Requirements: Node.js LTS and npm.

```bash
npm install
npm run dev
```

Open the local address shown by Vite.

## Scan the QR code with a phone

The QR code on the home page uses the address currently serving the app.

For a phone on the same Wi-Fi network:
1. Start Vite with network access:

   ```bash
   npm run dev -- --host 0.0.0.0
   ```

2. Open the Network URL printed by Vite on your computer.
3. Scan the QR code using a phone connected to the same Wi-Fi.

For public use, deploy the app and the QR code will use the deployed domain.

## Included

- Public landing page and shop-specific QR code
- Customer file selection and basic file validation
- Paper size, copy count, and color preferences
- Request reference number and browser-based request tracking

## Current limitations

This is a front-end stage. Files are not transmitted to a shop or printer. Only file name, file size, and print settings are kept in browser local storage for the request preview. Secure file transfer, automatic deletion, authentication, USB terminal intake, printer connection, and live shop status require backend implementation.
