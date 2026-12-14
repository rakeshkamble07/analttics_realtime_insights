# 02 — Feature Modules

Every frontend feature in the application is encapsulated in `frontend/src/features/<feature-name>/`. Below is a comprehensive breakdown of each module.

---

### 1. Dashboard (`frontend/src/features/dashboard/`)
- **Main View**: `DashboardPage.tsx`
- **Sub-components**:
  - `DashboardHeader.tsx`: Title, subtitle, date filter, export buttons.
  - `DashboardStats.tsx`: Key metrics grid (Total Revenue, Total Users, Total Orders, Conversion Rate).
  - `RevenueOverview.tsx`: Interactive revenue chart showing monthly trends with gradient area fill.
  - `UsersOverview.tsx`: Active vs. new user trends.
  - `TrafficSources.tsx`: Traffic channel breakdown (Direct, Organic, Social, Referral, Paid).
  - `RecentOrders.tsx`: Compact quick-view table of newest orders with status chips.
  - `ActivityFeed.tsx`: Real-time timeline of user actions, purchases, and system events.

---

### 2. Analytics (`frontend/src/features/analytics/`)
- **Main View**: `AnalyticsPage.tsx`
- **Sub-components**:
  - `AnalyticsHeader.tsx`: Date range dropdown (Today, 7 days, 30 days, 12 months) and report export action.
  - `AnalyticsStatCard.tsx`: Compact metric cards displaying currency (₹), counts, and percentage changes.
  - `AnalyticsRevenueChart.tsx`: High-detail area chart with custom tooltip showing revenue vs target.
  - `UserGrowthChart.tsx`: Multi-line chart tracking user acquisition velocity over time.
  - `DeviceBreakdown.tsx`: Donut/Pie chart showing traffic distribution (Mobile, Desktop, Tablet).
  - `TopPages.tsx`: Tabular metrics of most visited routes, bounce rates, and avg. session durations.
  - `TopProducts.tsx`: Best-selling items list with units sold, stock health, and revenue generation.

---

### 3. Users (`frontend/src/features/users/`)
- **Main View**: `Userpage.tsx`
- **Sub-components**:
  - `UsersPageHeader.tsx`: Title, user counts, Add User CTA modal trigger.
  - `UserStats.tsx`: KPI cards (Total Users, Active, New, Returning, Inactive, Banned).
  - `UserAnalytics.tsx`: Container for user growth charts and geographical breakdown.
  - `UsersByCountry.tsx`: Dual-mode component with tab toggle:
    1. **Map View**: Interactive SVG world map choropleth with percentage distribution bars.
    2. **Chart View**: Recharts horizontal bar chart with country flags (🇮🇳, 🇺🇸, 🇧🇷, 🇬🇧, 🇨🇦), user counts, and custom labels.
  - `UsersByRoleChart.tsx`: Role breakdown chart (Admins, Managers, Editors, Viewers).
  - `UsersManagement.tsx`: Wrapper for table, filter controls, and pagination.
  - `UserFilters.tsx`: Search bar, role filter dropdown, status filter dropdown, date selector, reset button.
  - `UsersTable.tsx`: Full-featured data table using `UserTableRow.tsx` with checkboxes, avatars, status tags, action menus (Edit, Suspend, Delete).
  - `UsersPagination.tsx`: Pagination controls (rows per page, current page, total count).

---

### 4. Orders (`frontend/src/features/orders/`)
- **Main View**: `OrderPage.tsx`
- **Sub-components**:
  - `OrdersHeader.tsx`: Title, search, and CSV export.
  - `OrderStats.tsx`: Total Orders, Completed Orders, Processing, Cancelled, Revenue, Avg Order Value.
  - `OrderStatusChart.tsx`: Donut chart showing order fulfillment status distribution.
  - `OrdersOverTimeChart.tsx`: Bar/Line timeline of incoming orders.
  - `RevenueOverTimeChart.tsx`: Revenue generated per day/week.
  - `OrdersTable.tsx`: Detailed tabular view with Order ID (`#ORD-1021`), customer name, product, amount (₹), payment method, and `OrderStatusChip.tsx`.

---

### 5. Products (`frontend/src/features/products/`)
- **Main View**: `ProductsPage.tsx`
- **Sub-components**:
  - `ProductsHeader.tsx`: Product catalog management header with "Add Product" button.
  - `ProductStats.tsx`: Total Products, Active, Sold, Revenue, Avg Selling Price, Out of Stock count.
  - `CategoryChart.tsx`: Product distribution by category (Electronics, Fashion, Home, etc.).
  - `ProductsAddedChart.tsx`: Monthly catalog expansion trajectory.
  - `RevenueChart.tsx`: Product category revenue comparison.
  - `ProductsManagement.tsx` and `ProductFilters.tsx`: Filter sidebar and shared filter state for search, category, status, price, and stock.
  - `ProductsTable.tsx`: Filterable, sortable, selectable, paginated inventory table with SKU, category, stock status, pricing, and row actions.

---

### 6. Reports (`frontend/src/features/reports/`)
- **Main View**: `ReportsPage.tsx`
- **Sub-components**:
  - `ReportsHeader.tsx`: Page title, date range, toggleable filters, and create-report action.
  - `ReportStats.tsx`: Total Reports, Reports Generated, Downloaded Reports, Scheduled Reports, Avg Generation Time.
  - `ReportsGeneratedChart.tsx`: Frequency timeline of generated reports.
  - `ReportsByTypeChart.tsx`: Breakdown by type (Financial, Sales, User Activity, Inventory).
  - `TopReportDownloadsChart.tsx`: Most frequently downloaded reports.
  - `ScheduledReports.tsx`: Active recurring export jobs (Daily, Weekly, Monthly).
  - `ReportsManagement.tsx` and `ReportFilters.tsx`: Collapsible filter sidebar for report search, type, status, and format.
  - `RecentReports.tsx`: Filtered, selectable, paginated report table with PDF/CSV/XLSX download actions.

---

### 7. Notifications (`frontend/src/features/notifications/`)
- **Main View**: `NotificationsPage.tsx`
- **Sub-components**:
  - `NotificationHeader.tsx`: Header with "Mark all as read" and settings shortcut.
  - `NotificationStats.tsx`: Total, Email, Push, SMS, and System Alert counts.
  - `NotificationFilters.tsx`: Tabs for All, Unread, System, Orders, Users, Support.
  - `NotificationList.tsx`: Rich interactive notification items with priority badges (`High`, `Medium`, `Low`), icons, timestamps, and mark as read/delete interactions.
  - `RecentActivity.tsx`: Stream of background system events.

---

### 8. Settings (`frontend/src/features/settings/`)
- **Main View**: `SettingsPage.tsx`
- **Features**:
  - Tabbed settings panel: General, Profile, Notifications, Security, Team, Billing.
  - Form controls for profile updates, email alerts toggle, 2FA setup, dark mode preference, API key generation.

---

### 9. Auth (`frontend/src/features/auth/`)
- **Views**:
  - `LoginForm.tsx`: User credentials form with validation, remember me, forgot password link, social logins.
  - `SignupForm.tsx`: Multi-field registration form with password strength indicator, terms checkbox.
  - `ForgotPasswordForm.tsx`: Email recovery form with status messages.
- **Showcase Panels**:
  - `LoginBrandPanel.tsx` & `LoginDashboardPreview.tsx`
  - `SignupBrandPanel.tsx` & `SignupDashboardPreview.tsx`
  - `AuthShell.tsx`: Responsive split layout coordinating brand panel and form.
