# 00 — Project Overview

## 1. Project Purpose & Summary
**Analytics Realtime Insights** is an enterprise-grade web application delivering real-time business intelligence, analytics visualization, user management, order processing, product catalog metrics, scheduled reports, system notifications, and account administration.

It is designed with modern dashboard aesthetics:
- High contrast, dark glassmorphic/gradient navigation sidebar.
- Crisp, card-based metric presentation with trend indicators.
- Interactive data visualizations (revenue trends, geographical choropleths, user growth, device breakdown, order status donuts).
- Cohesive enterprise theme using Material UI v9 and Tailwind CSS v4.

---

## 2. Technical Stack

| Layer | Technology | Version | Notes |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js | `16.3.2` | App Router architecture, route groups, server components + `"use client"` directives where needed. |
| **Language** | TypeScript | `^5` | Strict mode enabled, comprehensive types across data and components. |
| **UI Library** | Material UI (MUI) | `^9.3.1` | `@mui/material`, `@mui/icons-material`, Emotion styling engine (`@emotion/react`, `@emotion/styled`). |
| **Utility CSS** | Tailwind CSS | `^4.0.0` | `@tailwindcss/postcss`, inline `@theme` configuration in `globals.css`. |
| **Charts** | Recharts & MUI X-Charts | `^3.10.1` / `^9.12.0` | Recharts for flexible area/bar charts, `@mui/x-charts` for specialized charts. |
| **Typography** | Google Font (Noto Sans) | Next Font | Loaded via `next/font/google` as CSS variable `--font-noto-sans`. |
| **Icons** | Material Icons | `@mui/icons-material` | Outlined icon set used consistently across sidebar, cards, and action buttons. |

---

## 3. Directory Structure Map

```text
analytics_realtime_insights/
├── context/                   # <-- Master project context and architectural knowledge base
│   ├── README.md
│   ├── 00_PROJECT_OVERVIEW.md
│   ├── 01_ARCHITECTURE_AND_ROUTING.md
│   ├── 02_FEATURE_MODULES.md
│   ├── 03_DATA_AND_MODELS.md
│   ├── 04_DESIGN_SYSTEM_AND_STYLING.md
│   └── 05_CODING_STANDARDS_AND_PATTERNS.md
├── frontend/                  # Next.js application and Node.js dependencies
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
├── backend/                   # FastAPI application and PostgreSQL configuration
│   ├── app/
│   ├── migrations/
│   ├── tests/
│   └── docker-compose.yml
├── .agents/                   # Agent rules and IDE session discovery
│   └── rules/
│       └── project-context.md # Auto-loaded on every agent session
├── AGENTS.md                  # Project rules and context pointers
└── README.md                  # Workspace setup
```

---

## 4. Development Workflow & Commands

- **Frontend**: Run `npm run dev`, `npm run build`, `npm run start`, or `npm run lint` from `frontend/`.
- **Backend**: Run Docker Compose from `backend/`, or follow `backend/README.md` for local Python setup and tests.

---

## 5. Key Architecture Principles

1. **Separate Applications**: Frontend source and dependencies live in `frontend/`; FastAPI, migrations, and PostgreSQL configuration live in `backend/`.
2. **Feature-First Organization**: All feature-specific frontend logic, sub-components, and views live inside `frontend/src/features/<feature-name>/`.
3. **Thin Route Handlers**: Files inside `frontend/src/app/(dashboard)/<route>/page.tsx` render the corresponding feature page.
4. **Responsive Shell**: Pinned sidebar on desktop, responsive drawer on mobile; pinned header with search and user controls; main viewport scrolls independently with custom styled scrollbars.
