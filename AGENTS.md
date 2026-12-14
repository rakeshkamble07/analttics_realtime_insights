<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `frontend/node_modules/next/dist/docs/` before writing frontend code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `frontend/node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Analytics Realtime Insights — Project Context & Conventions

> **Permanent Project Knowledge**: The full architecture, feature list, design tokens, data models, and coding patterns are documented in the [`context/`](context/README.md) directory.

### Quick Project Summary
- **App**: Analytics Realtime Insights — modern dashboard for real-time analytics, user management, orders, products, reports, and notifications.
- **Tech Stack**: Frontend — Next.js 16.3.2 (App Router), React 19.2.8, TypeScript 5, Tailwind CSS 4, Material UI v9, Recharts & MUI X-Charts. Backend — FastAPI, SQLAlchemy, Alembic, PostgreSQL.
- **Project Roots**: Frontend code and Node.js manifests live in `frontend/`; Python API and PostgreSQL configuration live in `backend/`.
- **Root Redirection**: `/` redirects to `/login`.
- **Primary Shell**: `frontend/src/app/(dashboard)/layout.tsx` renders `DashboardLayout` with the pinned sidebar, header, and scrollable content area.
- **Feature Structure**: Frontend features live in `frontend/src/features/<feature-name>/`. Route pages in `frontend/src/app/` are thin wrappers around feature page components.
- **Context Docs**:
  - [Overview](context/00_PROJECT_OVERVIEW.md)
  - [Architecture & Routing](context/01_ARCHITECTURE_AND_ROUTING.md)
  - [Feature Modules](context/02_FEATURE_MODULES.md)
  - [Data & Models](context/03_DATA_AND_MODELS.md)
  - [Design System & Styling](context/04_DESIGN_SYSTEM_AND_STYLING.md)
  - [Coding Standards & Patterns](context/05_CODING_STANDARDS_AND_PATTERNS.md)
