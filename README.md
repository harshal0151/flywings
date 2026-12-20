# Flywings Consultants LLP: Next.js landing page

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit
- All copy, services, FAQ and contact details: `lib/content.js` (replace the [PLACEHOLDERS]).
- Colours and layout: `app/globals.css` (CSS variables at the top).
- Enquiry handling: `app/api/contact/route.js` currently logs to the server console.
  Add your email/CRM call where marked (Resend, SMTP, Zoho, Google Sheets, etc.).

## Deploy
Vercel works out of the box. For cPanel/VPS hosting, run `npm run build && npm start` behind Node 18+.
