# Analytics Realtime Insights

This repository contains two separate applications:

- [`frontend/`](./frontend/README.md) — Next.js dashboard.
- [`backend/`](./backend/README.md) — FastAPI service and PostgreSQL setup.

## Local development

Start the API and PostgreSQL from `backend/`:

```powershell
cd backend
docker compose up --build
```

In a second terminal, start the Next.js app from `frontend/`:

```powershell
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:3000`; the API docs are at
`http://localhost:8000/docs`.

Each project has its own dependency manifest and environment example. Do not
commit local `.env` files.
