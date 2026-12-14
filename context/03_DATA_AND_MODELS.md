# 03 — Data & Models

The frontend currently operates with high-fidelity, realistic mock data stored inside `frontend/src/data/`, with strict TypeScript definitions in `frontend/src/types/` and local `*.types.ts` files. The separate FastAPI service lives in `backend/`.

---

## 1. Mock Data Files

| File | Primary Exports | Purpose |
| :--- | :--- | :--- |
| **`frontend/src/data/users.ts`** | `userStats`, `users`, `countryData`, `roleData` | User counts, user records with avatars & roles, geographic metrics (India, US, Brazil, UK, Canada). |
| **`frontend/src/data/orders.ts`** | `orderStats`, `orders` | Transaction records (`#ORD-1021`), status (`Completed`, `Processing`, `Cancelled`), payment methods, revenue KPIs. |
| **`frontend/src/data/products.ts`** | `data.stats`, `data.products` | Product inventory, SKU, pricing in INR (₹), stock status (`Active`, `Low Stock`, `Out of Stock`), sold units. |
| **`frontend/src/data/reportsData.ts`** | `reportStats`, `reportsGeneratedData`, `recentReports`, `scheduledReports` | Analytics reporting log, scheduled export jobs, file formats (`PDF`, `CSV`, `XLSX`). |
| **`frontend/src/data/notifications.ts`** | `data.stats`, `data.notifications` | Notification items, categories (`System Alert`, `Order`, `User`), priority (`High`, `Medium`, `Low`), read status. |

---

## 2. Core TypeScript Interfaces

### User Models (`frontend/src/types/user.ts`)
```typescript
export interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
  role: "Admin" | "Editor" | "Viewer" | "Manager";
  status: "Active" | "Inactive" | "Banned";
  joinedDate: string;
  lastActive: string;
  country: string;
}

export interface UserStat {
  title: string;
  value: string;
  percentage: string;
  trend: "up" | "down";
  icon: string;
}
```

### Order Models (`frontend/src/features/orders/order.types.ts`)
```typescript
export interface Order {
  id: string; // e.g. "#ORD-1021"
  customer: string;
  date: string;
  product: string;
  amount: number;
  status: "Completed" | "Processing" | "Cancelled";
  paymentMethod: "Credit Card" | "UPI" | "Net Banking" | "PayPal";
}

export interface OrderStat {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  icon: string;
}
```

### Product Models (`frontend/src/data/products.ts`)
```typescript
export type Product = {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: string;
  stock: number;
  sold: number;
  revenue: string;
  status: "Active" | "Low Stock" | "Out of Stock";
};
```

### Notification Models (`frontend/src/data/notifications.ts`)
```typescript
export type NotificationType = "System Alert" | "Order" | "User" | "Report" | "Support" | "Product";
export type NotificationPriority = "High" | "Medium" | "Low";
export type NotificationStatus = "Unread" | "Read";

export interface NotificationItem {
  id: number;
  title: string;
  description: string;
  type: NotificationType;
  priority: NotificationPriority;
  recipient: string;
  time: string;
  status: NotificationStatus;
  icon: string;
}
```

---

## 3. Connecting to Real APIs (Future Integration Pattern)

When replacing mock data with real backend endpoints:
1. Implement resource endpoints in `backend/app/api/`.
2. Place frontend API clients in `frontend/src/lib/` or a dedicated frontend services directory.
3. Use React Query / SWR or standard React `useEffect` / Server Components for data hydration.
4. Keep the data contracts matching the types above to ensure existing UI components require minimal or no changes.
