"use client";

import { Button } from "@mui/material";
import SectionCard from "@/components/ui/SectionCard";
import ReusableTable, { TableColumn } from "@/components/ui/ReusableTable";
import OrderStatusChip from "@/features/orders/components/OrderStatusChip";
import { OrderStatus } from "@/features/orders/order.types";

interface Order {
  id: string;
  customer: string;
  date: string;
  amount: string;
  status: string;
  payment: string;
}

const orders: Order[] = [
  {
    id: "#ORD-1021",
    customer: "Jane Cooper",
    date: "May 24, 2024 10:30 AM",
    amount: "₹12,450",
    status: "Completed",
    payment: "Credit Card",
  },
  {
    id: "#ORD-1020",
    customer: "Ralph Edwards",
    date: "May 24, 2024 09:15 AM",
    amount: "₹8,750",
    status: "Processing",
    payment: "UPI",
  },
  {
    id: "#ORD-1019",
    customer: "Devon Lane",
    date: "May 23, 2024 08:45 PM",
    amount: "₹15,200",
    status: "Completed",
    payment: "Net Banking",
  },
  {
    id: "#ORD-1018",
    customer: "Cody Fisher",
    date: "May 23, 2024 07:30 PM",
    amount: "₹6,980",
    status: "Cancelled",
    payment: "Wallet",
  },
  {
    id: "#ORD-1017",
    customer: "Kristin Watson",
    date: "May 23, 2024 06:20 PM",
    amount: "₹9,450",
    status: "Completed",
    payment: "Credit Card",
  },
];

const columns: TableColumn<Order>[] = [
  {
    key: "id",
    label: "Order ID",
  },
  {
    key: "customer",
    label: "Customer",
  },
  {
    key: "date",
    label: "Date",
  },
  {
    key: "amount",
    label: "Amount",
  },
  {
    key: "status",
    label: "Status",
    render: (value) => <OrderStatusChip status={value as OrderStatus} />,
  },
  {
    key: "payment",
    label: "Payment Method",
  },
];

export default function RecentOrders() {
  return (
    <SectionCard
      title="Recent Orders"
      action={
        <Button
          size="small"
          variant="outlined"
          sx={{
            textTransform: "none",
          }}
        >
          View All
        </Button>
      }
    >
      <ReusableTable
        columns={columns}
        rows={orders}
        getRowId={(row) => row.id}
      />
    </SectionCard>
  );
}
