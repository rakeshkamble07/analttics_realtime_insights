# 01 — Architecture & Routing

## 1. Next.js App Router Structure

The application leverages Next.js 16 App Router with Route Groups to separate authentication workflows from the authenticated dashboard layout.

```text
frontend/src/app/
├── layout.tsx                     # Root Layout: Loads Noto_Sans & MuiProvider
├── page.tsx                       # Root Route: Server redirect to /login
├── globals.css                    # Tailwind CSS v4 directives
├── not-found.tsx                  # Custom 404 page
│
├── (auth)/                        # Route Group: Unauthenticated authentication flows
│   ├── layout.tsx                 # Full-viewport centered layout for auth screens
│   ├── login/page.tsx             # -> Renders LoginForm
│   ├── signup/page.tsx            # -> Renders SignupForm
│   └── forgot-password/page.tsx   # -> Renders ForgotPasswordForm
│
└── (dashboard)/                   # Route Group: Authenticated dashboard shell
    ├── layout.tsx                 # -> Wraps children in AppLayout (DashboardLayout)
    ├── dashboard/page.tsx         # -> Renders DashboardPage
    ├── analytics/page.tsx         # -> Renders AnalyticsPage
    ├── users/page.tsx             # -> Renders UsersPage
    ├── orders/page.tsx            # -> Renders OrderPage
    ├── products/page.tsx          # -> Renders ProductsPage
    ├── reports/page.tsx           # -> Renders ReportsPage
    ├── notifications/page.tsx     # -> Renders NotificationsPage
    └── settings/page.tsx          # -> Renders SettingsPage
```

The frontend is an independent Next.js project under `frontend/`. The Python
API and PostgreSQL setup are maintained separately under `backend/`.

---

## 2. Shell Layout (`DashboardLayout.tsx`)

The dashboard layout (`frontend/src/components/layout/DashboardLayout.tsx`) uses a standard modern SaaS layout:

- **Desktop (md and up)**:
  - Pinned left sidebar (`AppSidebar.tsx`): Width `252px`, fixed height `100vh`, dark gradient background (`#061225` to `#07172d`), custom slim scrollbar.
  - Right container: Flex column occupying remaining width (`flex: 1`, `minWidth: 0`), fixed `100vh`.
  - Pinned header (`AppHeader.tsx`): Top bar with search input, notifications bell (with unread badge), user avatar, profile menu, and mobile hamburger button.
  - Main content box: Takes remaining height (`flex: 1`), with independent vertical scrolling (`overflowY: "auto"`), subtle gray scrollbar, and padded container (`p: { xs: 2, md: 3 }`, `maxWidth: 1600px`).

- **Mobile (below md)**:
  - Sidebar collapses into an MUI `Drawer` triggered by the hamburger icon in `AppHeader`.
  - Drawer paper background matches the dark sidebar theme (`#061225`, width `280px`).

---

## 3. Sidebar Navigation Links (`AppSidebar.tsx`)

The sidebar manages active route highlighting with `usePathname()` from `next/navigation`:

| Label | Route | Icon | Badge / Status |
| :--- | :--- | :--- | :--- |
| **Dashboard** | `/dashboard` | `DashboardOutlined` | Default overview |
| **Analytics** | `/analytics` | `BarChartOutlined` | Detailed performance & charts |
| **Users** | `/users` | `GroupOutlined` | User management & geo distribution |
| **Orders** | `/orders` | `ShoppingCartOutlined` | Order list & status metrics |
| **Products** | `/products` | `Inventory2Outlined` | Product catalog & inventory |
| **Reports** | `/reports` | `DescriptionOutlined` | Scheduled & on-demand reports |
| **Notifications** | `/notifications`| `NotificationsNoneOutlined` | Badge count: `3` |
| **Settings** | `/settings` | `SettingsOutlined` | Configuration & preferences |

---

## 4. Auth Route Shell (`AuthShell.tsx`)

Authentication screens are designed with a high-conversion split-panel:
- **Left Panel (Brand / Showcase)**: Contains branding typography, feature highlights, and live preview cards (`LoginDashboardPreview.tsx`, `SignupDashboardPreview.tsx`, `DashboardPreview.tsx`) simulating real-time analytics graphs.
- **Right Panel (Form)**: Interactive form with validated inputs, social login buttons (Google, GitHub), remember me checkboxes, and navigation between login, signup, and password recovery.
