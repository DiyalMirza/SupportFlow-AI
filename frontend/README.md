# SupportFlow AI — Project Showcase

A responsive React/Vite project showcase for an AI customer-support automation project.

## What's included
- Project overview and feature highlights
- Interactive chat preview with safe sample responses
- Architecture diagram
- Tested-capability section
- Responsive desktop/mobile layout

## Run locally on Windows

1. Install Node.js (LTS) if it is not already installed.
2. Extract this ZIP.
3. Open Command Prompt inside the extracted `ai-customer-support-showcase` folder.
4. Run:

```bash
npm install
copy .env.example .env
npm run dev
```

5. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Demo mode and live n8n connection

By default, the chat runs in local demo mode. It uses sample responses and does not send emails, create tickets, or access real customer data.

To connect a public n8n Chat Trigger production webhook:
1. Configure and test the n8n Chat Trigger workflow first.
2. Copy its production webhook URL.
3. Put it in `.env` as `VITE_N8N_CHAT_WEBHOOK_URL=...`.
4. Restart the Vite dev server.

The frontend currently sends `{ "chatInput": "...", "sessionId": "..." }` and expects a JSON response containing `output`, `text`, `response`, or `message`. Adjust the request/response mapping if your n8n workflow uses a different format.

**Important:** Do not expose credentials, database URLs, SMTP passwords, API keys, or private customer data in frontend environment variables. Anything prefixed with `VITE_` is public in the browser. Use only a public webhook designed for this demo, with appropriate rate limits and safeguards.

## Before publishing
- Replace the generic GitHub link in `src/App.jsx` with your actual repository URL.
- Keep the demo dataset fictional.
- Confirm the live webhook does not expose private data or trigger real emails for arbitrary visitors.
- Deploy the built frontend to a static hosting provider (for example, Vercel, Netlify, or GitHub Pages).
