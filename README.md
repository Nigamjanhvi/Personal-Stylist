# Personal Stylist Chatbot

This is a portfolio-ready Personal Stylist Chatbot web app: a React frontend (Vite) and Node.js + Express backend. The chatbot provides outfit recommendations, color combinations, accessories, hairstyle suggestions, and occasion-based styling advice. It can integrate with OpenAI (optional) and uses a dummy trend dataset when OpenAI is not available.

## Features
- Modern responsive chat-style UI with animations
- Reusable React components and simple state management
- `/api/suggest` endpoint that accepts user details and returns structured fashion recommendations
- Optional local image upload for outfit feedback (files stored in `server/uploads`)
- Trend-based suggestions from `server/data/trends.json`
- OpenAI integration (if `OPENAI_API_KEY` is provided)

## Quick start

1. Clone or copy the repo.
2. Install dependencies for both server and client.

Windows (PowerShell):

```powershell
cd "c:\Users\janhv\OneDrive\Desktop\Personal stylist Chatbot\server"
npm install
cd "..\client"
npm install
```

3. Configure environment variables for the server (optional):

Create `server/.env` with:

```
OPENAI_API_KEY=your_api_key_here
PORT=4000
```

If no `OPENAI_API_KEY` is provided, the server will return deterministic suggestions based on trends dataset.

4. Run both apps in two terminals:

```powershell
# Terminal 1 (server)
cd "c:\Users\janhv\OneDrive\Desktop\Personal stylist Chatbot\server"
npm run dev

# Terminal 2 (client)
cd "c:\Users\janhv\OneDrive\Desktop\Personal stylist Chatbot\client"
npm run dev
```

Open `http://localhost:5173` (Vite default) for the frontend and it will talk to the server (default port 4000).

## Project structure
- `server/` - Express backend, `/api/suggest`, upload handling, trends dataset
- `client/` - Vite + React frontend with chat UI

## Deploying
- Build the client (`npm run build` in `client`) and serve `client/dist` with any static host. The server can be deployed to Heroku, Vercel (server as separate API), or any Node host.

## License
MIT
