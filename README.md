# Signal Stack
Website research, adaptive interview, source discovery, crawler, ranking, brief and scheduler.

## Run (PowerShell)
    Copy-Item .env.example .env   # add your keys
    cd backend; python -m venv venv; venv\Scripts\Activate.ps1
    pip install -r requirements.txt; uvicorn app.main:app
    # second terminal
    cd frontend; npm install; npm run dev
Open http://localhost:3000

## Design
FastAPI + SQLite (signal.db) + Next.js. Gemini with Groq fallback. The score is computed in code (25/25/15/15/10/10).
Signals are dropped unless the quoted evidence appears in the fetched text. The scheduler checks hourly while the backend runs.

## Limits
See TECHNICAL.md and COSTS.md. No login, local use only.
Built with AI coding tools.
