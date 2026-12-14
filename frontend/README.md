# Analytics Realtime Insights Frontend

The Next.js App Router application is maintained separately from the Python
API in `backend/`.

## Start the frontend

From this directory:

```powershell
npm install
npm run dev
```

The app is available at `http://localhost:3000`. Set
`NEXT_PUBLIC_API_URL=http://localhost:8000` in `.env.local` when using the
local backend. `.env.example` provides the local API URL.

## Commands

```powershell
npm run dev
npm run lint
npm run build
npm run start
```
