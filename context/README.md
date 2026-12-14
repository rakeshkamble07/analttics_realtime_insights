# Analytics Realtime Insights — Knowledge & Context Base

Welcome to the central context directory for the **Analytics Realtime Insights** project.
This directory is structured so that any developer or AI assistant starting a new session can immediately understand the architecture, design choices, feature breakdown, data models, and coding conventions without having to re-scan the codebase from scratch.

---

## 📚 Context Navigation

| File | Description |
| :--- | :--- |
| **[`00_PROJECT_OVERVIEW.md`](./00_PROJECT_OVERVIEW.md)** | Project identity, separate frontend/backend roots, environment setup, and scripts. |
| **[`01_ARCHITECTURE_AND_ROUTING.md`](./01_ARCHITECTURE_AND_ROUTING.md)** | Frontend Next.js structure, backend API, layouts, and routes. |
| **[`02_FEATURE_MODULES.md`](./02_FEATURE_MODULES.md)** | Overview of the application's feature modules. |
| **[`03_DATA_AND_MODELS.md`](./03_DATA_AND_MODELS.md)** | Frontend TypeScript interfaces, mock data, and API contracts. |
| **[`04_DESIGN_SYSTEM_AND_STYLING.md`](./04_DESIGN_SYSTEM_AND_STYLING.md)** | Frontend design system, colors, charts, and responsive rules. |
| **[`05_CODING_STANDARDS_AND_PATTERNS.md`](./05_CODING_STANDARDS_AND_PATTERNS.md)** | Frontend component/page conventions and Next.js patterns. |

---

## ⚡ Quick Reference for AI Sessions

- **App Root Redirection**: Visiting `/` redirects automatically to `/login`.
- **Primary Layout**: Dashboard routes live inside `frontend/src/app/(dashboard)/layout.tsx` and use `DashboardLayout`.
- **Page Implementation Pattern**: Frontend route pages in `frontend/src/app/` render feature components from `frontend/src/features/`.
- **Styling Paradigm**: Hybrid approach — MUI v9 components (`sx={{ ... }}`) combined with Tailwind CSS v4 utility classes.
- **Charts**: Built with `recharts` and `@mui/x-charts`.
- **Path Aliases**: The frontend uses `@/*` mapped to `frontend/src/*`.
