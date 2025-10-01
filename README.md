# Task Manager – Fullstack (FastAPI + Next.js)

## Szybki start (Docker)
1. W katalogu głównym uruchom:
   ```bash
   docker compose up --build
   ```
2. Frontend: http://localhost:3000  
   Backend:  http://localhost:8000

## Ręcznie (lokalnie)
### Backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
cp .env.local.example .env.local   # upewnij się, że URL wskazuje na backend, np. http://localhost:8000
npm install
npm run dev
```

Otwórz http://localhost:3000
