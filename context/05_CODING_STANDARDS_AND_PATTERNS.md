# 05 — Coding Standards & Development Patterns

Follow these standards when extending, maintaining, or adding new features to the project.

---

## 1. Feature Addition Protocol

When introducing a new section or page (e.g. `billing` or `integrations`):

1. **Create the Feature Folder**:
   Add `frontend/src/features/<feature-name>/`:
   ```text
   frontend/src/features/<feature-name>/
   ├── components/
   │   ├── FeatureHeader.tsx
   │   └── FeatureContent.tsx
   ├── <feature-name>.types.ts (if specific)
   └── <FeatureName>Page.tsx (main view)
   ```

2. **Add Mock Data (if applicable)**:
   Add data generator or mock lists inside `frontend/src/data/<feature-name>.ts`.

3. **Wire App Router Route**:
   Create `frontend/src/app/(dashboard)/<feature-name>/page.tsx`:
   ```tsx
   import FeatureNamePage from "@/features/<feature-name>/<FeatureName>Page";

   export default function Page() {
     return <FeatureNamePage />;
   }
   ```

4. **Register in Sidebar**:
   Open `frontend/src/components/layout/AppSidebar.tsx` and add your route to `menuItems`:
   ```tsx
   {
     label: "Feature Name",
     icon: FeatureIconOutlined,
     path: "/<feature-name>",
   }
   ```

---

## 2. Server Components vs. Client Components

- Next.js 16 defaults components to Server Components.
- Any component that uses state (`useState`), effects (`useEffect`), event handlers (`onClick`, `onChange`), chart libraries (`recharts`, `@mui/x-charts`), or Next.js client hooks (`usePathname`, `useRouter`, `useSearchParams`) **must** include:
  ```tsx
  "use client";
  ```
  at the very top of the file before any imports.
- Keep route entrypoints (`page.tsx`) as Server Components wherever possible, delegating client interactivity to feature components.

---

## 3. MUI v9 & React 19 Compatibility Rules

- Material UI v9 is paired with React 19 in this project.
- **Provider Wrapper**: `frontend/src/components/providers/MuiProvider.tsx` wraps all children in `AppRouterCacheProvider` (Emotion) and `ThemeProvider`.
- **Styling**: Prefer the `sx` prop for responsive layout and theming tokens:
  ```tsx
  <Box
    sx={{
      display: "flex",
      flexDirection: { xs: "column", md: "row" },
      gap: 2,
      p: 2.5,
    }}
  >
  ```
- **Icons**: Always import outlined icons from `@mui/icons-material/<IconName>Outlined` or `@mui/icons-material/<IconName>` to maintain aesthetic harmony.

---

## 4. Import Path Aliasing

Always use the configured TypeScript alias `@/*` which resolves to `frontend/src/*`:
- `@/components/...`
- `@/features/...`
- `@/data/...`
- `@/lib/...`
- `@/types/...`
- `@/theme/...`

Avoid deep relative traversals like `../../../../components/`.

---

## 5. Currency & Number Formatting

- Financial numbers in this project represent Indian Rupees (`₹`) or formatted international metrics.
- Format large numbers with comma delimiters (e.g. `12,45,678` or `1,250`).
- Helper functions can be added to `frontend/src/lib/utils.ts`.
