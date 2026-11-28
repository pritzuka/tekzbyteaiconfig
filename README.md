# TEKZBYTE — AI Chatbot Training Lab

A frontend-only V1 for the Tekzbyte Learnz exhibition experience. Students can configure a chatbot, inspect a prompt preview, try clearly labelled simulated responses, and download a locally generated achievement card. The separate educational presentation is configured via `VITE_PRESENTATION_URL` and is never embedded by default.

## Run locally

```bash
npm install
npm run dev
```

Create a `.env` file to configure the separate presentation resource:

```env
VITE_PRESENTATION_URL=https://your-presentation-url.example
```

Build for production with `npm run build`.

## Architecture notes

- Student flow: `/ai-lab`, `/ai-lab/dashboard`, `/ai-lab/presentation`, `/ai-lab/configure`, `/ai-lab/test`, `/ai-lab/completion`.
- Admin placeholders: `/ai-lab/admin` and the templates, presentation, usage and settings subroutes. No admin authentication or operational controls are implemented.
- `src/lib/prompt.ts` generates a browser-side preview only. A production backend must enforce protected instructions server-side.
- `src/services/mockAI.ts` is an explicit simulation adapter. Replace it with a backend call to `POST /api/chat/test`; never expose provider keys in this client.
- Exhibition session data is held in `sessionStorage` and can be reset from the welcome flow. No student identity is collected.
- Achievement image generation uses the browser Canvas API.
