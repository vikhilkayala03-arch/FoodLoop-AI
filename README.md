# FoodLoop AI

AI-powered food surplus listing, redistribution coordination and waste-reduction insights platform.

## Features
- Dashboard with donation activity and impact indicators.
- Create, search and filter surplus-food listings.
- Track listings through Available, Reserved and Collected statuses.
- AI inventory insights using Google Gemini, OpenAI or OpenRouter.
- Bring-your-own API key and model selection in Settings.
- Demo mode works without an API key (AI insights are clearly labelled as demo).
- Responsive UI and local JSON persistence for easy local evaluation.

## Requirements
- Node.js 18+ (20+ recommended)
- An API key from Gemini, OpenAI or OpenRouter for live AI insights (optional for demo mode)

## Run locally
Open a terminal in the project root:

```bash
npm install
npm run install:all
npm run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173). Backend runs on http://localhost:5000.

If you prefer separate terminals:

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

## Connect an AI model
1. Open **Settings → AI model settings** in the app.
2. Choose Google Gemini, OpenAI or OpenRouter.
3. Enter a model ID supported by your provider.
4. Paste your API key and select **Save & connect provider**.
5. Open **AI insights** and generate a recommendation.

The key is held in backend memory for the current server session and is not sent back to the browser. Restarting the backend clears a key entered through the UI. For deployment, set `AI_PROVIDER`, `AI_MODEL` and `AI_API_KEY` as server-side environment variables or implement authenticated secret storage. Never commit real API keys to GitHub.

## Project structure

```text
FoodLoop-AI/
├── backend/
│   ├── src/ai.js
│   ├── src/server.js
│   ├── src/store.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/main.jsx
│   ├── src/style.css
│   ├── index.html
│   └── package.json
└── package.json
```

## Important project limitations / next development steps
- Current persistence uses a local JSON file for a simple demo. For production, replace it with Supabase or MongoDB and add authentication, role-based access and audit logs.
- The current matching and AI insights are advisory. The app does not verify recipient identity, pickup completion, food temperature, allergens or legal food-safety compliance.
- The dashboard's weekly chart and impact estimate are illustrative demo data, not verified impact measurements. Replace them with measured pickup and weight records before presenting as actual outcomes.
- Add map/geocoding and notification integrations before using this for real-world food distribution.

## Suggested capstone demonstration
1. Add a donation as a restaurant/supermarket.
2. Search and filter available listings.
3. Change a listing from Available to Reserved, then Collected.
4. Connect a Gemini/OpenAI/OpenRouter key.
5. Ask AI which donations need attention first.
6. Explain that all food safety checks and recipient/pickup confirmation remain human-verified.
