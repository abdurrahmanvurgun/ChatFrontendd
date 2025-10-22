# ChatFrontend (Next.js)

Minimal Next.js scaffold to connect to the existing ChatBackend SignalR hub and REST API.

Requirements:
- Node 18+ / npm

Quick start:

1. cd ChatFrontend
2. npm install
3. npm run dev

By default frontend expects backend at `http://localhost:5000`. You can override with:

- Set an environment variable in your shell (temporary):

	export NEXT_PUBLIC_API_URL=http://localhost:5000

Or create a local env file for development (recommended):

1. Copy the example file:

	 cp .env.example .env.local

2. Edit `.env.local` if you need a different URL.

Note: Next.js reads `NEXT_PUBLIC_*` variables at build/dev start. If you change `.env.local`, restart the dev server (`npm run dev`) for changes to take effect.

Notes:
- This is a minimal scaffold. Replace the fake login flow with real REST login to obtain a JWT.
- SignalR hub path used: `/chathub` (check `ChatBackend/Program.cs`).
