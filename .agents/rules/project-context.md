# Analytics Realtime Insights — Workspace Agent Rules & Project Context

> **Automatic Context Loading**: This rule file is loaded on every session. Refer to [`context/`](file:///c:/Users/Rakesh%20Kamble/Work%20Space/Frontend/analytics_realtime_insights/context/README.md) for full architectural documentation.

## Project Summary
- **App**: Analytics Realtime Insights — modern dashboard for business intelligence, users, orders, products, reports, and notifications.
- **Stack**: Frontend — Next.js 16.3.2, React 19.2.8, TypeScript 5, Tailwind CSS 4, MUI v9, Recharts & MUI X-Charts. Backend — FastAPI, SQLAlchemy, Alembic, PostgreSQL.
- **Project Roots**: Next.js lives in `frontend/`; Python API and database setup live in `backend/`.
- **Port / Dev**: Run `npm run dev` in `frontend/` (port 3000); run the API from `backend/` (port 8000).
- **Root Route**: `/` redirects to `/login`.
- **Main Shell**: Dashboard pages render inside `frontend/src/app/(dashboard)/layout.tsx` using `DashboardLayout`.

## Architecture & Code Guidelines
1. **Feature-First**: All frontend feature code lives under `frontend/src/features/<feature-name>/`.
2. **Thin Routes**: App router pages (`frontend/src/app/(dashboard)/<route>/page.tsx`) only import and mount feature views.
3. **Client Components**: Always mark components using hooks/interactivity/charts with `"use client";`.
4. **Mock Data**: Stored in `frontend/src/data/*.ts`.
5. **Path Aliasing**: Always use `@/*` imports pointing to `frontend/src/*`.

## Documentation Index
- Overview: [`context/00_PROJECT_OVERVIEW.md`](file:///c:/Users/Rakesh%20Kamble/Work%20Space/Frontend/analytics_realtime_insights/context/00_PROJECT_OVERVIEW.md)
- Routing: [`context/01_ARCHITECTURE_AND_ROUTING.md`](file:///c:/Users/Rakesh%20Kamble/Work%20Space/Frontend/analytics_realtime_insights/context/01_ARCHITECTURE_AND_ROUTING.md)
- Features: [`context/02_FEATURE_MODULES.md`](file:///c:/Users/Rakesh%20Kamble/Work%20Space/Frontend/analytics_realtime_insights/context/02_FEATURE_MODULES.md)
- Data Models: [`context/03_DATA_AND_MODELS.md`](file:///c:/Users/Rakesh%20Kamble/Work%20Space/Frontend/analytics_realtime_insights/context/03_DATA_AND_MODELS.md)
- Design System: [`context/04_DESIGN_SYSTEM_AND_STYLING.md`](file:///c:/Users/Rakesh%20Kamble/Work%20Space/Frontend/analytics_realtime_insights/context/04_DESIGN_SYSTEM_AND_STYLING.md)
- Coding Standards: [`context/05_CODING_STANDARDS_AND_PATTERNS.md`](file:///c:/Users/Rakesh%20Kamble/Work%20Space/Frontend/analytics_realtime_insights/context/05_CODING_STANDARDS_AND_PATTERNS.md)
