"use client";

import { useState } from "react";
import { Box } from "@mui/material";

import OrderFilters from "./OrderFilters";
import OrdersTable from "./OrdersTable";
import { Order, OrderFilterState } from "../order.types";

interface OrdersManagementProps {
  filterOpen?: boolean;
  orders: Order[];
  loading: boolean;
  deletingOrderId: string | null;
  onView: (order: Order) => void;
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
}

export default function OrdersManagement({
  filterOpen = true,
  orders,
  loading,
  deletingOrderId,
  onView,
  onEdit,
  onDelete,
}: OrdersManagementProps) {
  const [filters, setFilters] = useState<OrderFilterState>({
    search: "",
    status: "All Status",
    paymentMethod: "All Payments",
    amountRange: "All Amounts",
    dateRange: "All Dates",
  });

  const handleFilterChange = (key: keyof OrderFilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearAll = () => {
    setFilters({
      search: "",
      status: "All Status",
      paymentMethod: "All Payments",
      amountRange: "All Amounts",
      dateRange: "All Dates",
    });
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          lg: filterOpen ? "260px 1fr" : "1fr",
        },
        gap: 2,
        mt: 2,
        alignItems: "start",
      }}
    >
      {filterOpen && (
        <OrderFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearAll={handleClearAll}
        />
      )}

      <OrdersTable
        orders={orders}
        loading={loading}
        deletingOrderId={deletingOrderId}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearAll={handleClearAll}
        onView={onView}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </Box>
  );
}
