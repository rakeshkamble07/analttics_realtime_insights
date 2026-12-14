# 04 — Design System & Styling

The UI follows a unified design language that combines **Material UI (MUI v9)** components with **Tailwind CSS v4** utility styling.

---

## 1. Color Palette & Tokens

### Primary & Accent Colors
- **Brand Primary**: `#4F2DED` (Vibrant Indigo/Purple) — used for active buttons, active tabs, progress highlights, and main accents.
- **Brand Primary Hover**: `#4324D6`
- **Secondary / Supporting**:
  - Success / Growth: `#10B981` / `#E5F7EC`
  - Warning / Attention: `#F59E0B` / `#FFF1DD`
  - Error / Alert: `#EF4444` / `#FEE2E2`
  - Info / Highlight: `#06B6D4` / `#E8E9FF`

### Surface & Background Colors
- **Main Viewport Background**: `#f8f9fc` (Slight off-white gray creating contrast against white cards).
- **Card Background**: `#ffffff` with subtle borders (`1px solid #e5e7eb` or `#f1f5f9`).
- **Sidebar Background**: `linear-gradient(180deg, #061225 0%, #07172d 100%)` (Deep midnight navy/slate).
- **Header Background**: `#ffffff` with sticky positioning and bottom border `1px solid #e5e7eb`.

### Typography Colors
- **Text Primary**: `#111827` (Dark slate)
- **Text Secondary**: `#53617A` / `#6B7280` (Muted gray for subtitles, labels, and secondary metadata)
- **Border Lines**: `#E5E7EB` / `#E2E8F0`

Light and dark mode share neutral CSS tokens: `--surface`, `--surface-muted`,
`--text-primary`, `--text-secondary`, `--text-muted`, and `--border`. Use these
tokens for neutral UI colors so existing screens respond to the selected theme.
Keep semantic status colors and chart series colors separate.

---

## 2. Typography

Configured in `frontend/src/app/layout.tsx` and `frontend/src/theme/theme.ts`:
- **Font Family**: Google Font `Noto Sans` via `next/font/google`, mapped to `--font-noto-sans`.
- **Fallbacks**: `Arial, Helvetica, sans-serif`.
- **Weights**: 400 (regular), 500 (medium), 600 (semi-bold), 700 (bold).

---

## 3. Card & Container Standards

All major dashboard widgets follow card standards:
- **Border Radius**: `12px` or `16px` (`borderRadius: 3` in MUI).
- **Box Shadow**: Subtle multi-layer elevation, e.g.:
  `boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)"`
- **Inner Padding**: Standard `p: { xs: 2, sm: 2.5 }`.
- **Card Headers**: Title on left (16px, font-weight 600), action dropdown or time toggle on right.

---

## 4. Reusable UI Components (`frontend/src/components/ui/`)

### `StatCard.tsx`
Displays a high-level KPI:
- Title (e.g., "Total Revenue", "Active Users")
- Big value with currency formatting (e.g., "₹12,45,678")
- Percentage badge with green/red indicator for positive/negative change
- Icon container with tinted circular background

### `SectionCard.tsx`
Standard container for grouped analytics widgets and tables.

### `ReusableTable.tsx`
Generic table container with clean header rows, zebra or border-separated rows, and responsive horizontal scrolling.

---

## 5. Chart Styling Conventions

When rendering Recharts charts:
- Always wrap in `<ResponsiveContainer width="100%" height={...}>`.
- Set `<CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />`.
- Use custom tooltips with rounded corners, white background, and shadow for consistency.
- Linear gradients for Area charts (e.g., `<defs><linearGradient id="colorRevenue" ...>`).
- Rounded bar tops: `radius={[4, 4, 0, 0]}` for vertical bars, or `radius={[0, 4, 4, 0]}` for horizontal bars.
