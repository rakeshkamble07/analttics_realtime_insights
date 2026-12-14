"use client";

import { useState } from "react";
import { Alert, Box } from "@mui/material";

import OrdersHeader from "./components/OrdersHeader";
import OrderStats from "./components/OrderStats";
import OrdersAnalytics from "./components/OrdersAnalytics";
import OrdersManagement from "./components/OrdersManagement";
import OrderFormDialog from "./components/OrderFormDialog";
import OrderDetailsDialog from "./components/OrderDetailsDialog";
import { Order, OrderPayload } from "./order.types";
import {
  getApiErrorMessage,
  useCreateOrderMutation,
  useDeleteOrderMutation,
  useLazyGetOrderQuery,
  useListOrdersQuery,
  useUpdateOrderMutation,
} from "@/lib/api";

export default function OrdersPage() {
  const [filterOpen, setFilterOpen] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);
  const [deletingOrderId, setDeletingOrderId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const { data: orders = [], error: loadError, isLoading } =
    useListOrdersQuery();
  const [createOrder] = useCreateOrderMutation();
  const [updateOrder] = useUpdateOrderMutation();
  const [deleteOrder] = useDeleteOrderMutation();
  const [getOrder] = useLazyGetOrderQuery();

  const handleNewOrder = () => {
    setActionError(null);
    setEditingOrder(null);
    setFormOpen(true);
  };

  const handleEditOrder = (order: Order) => {
    setActionError(null);
    setEditingOrder(order);
    setFormOpen(true);
  };

  const handleSaveOrder = async (payload: OrderPayload) => {
    setSubmitting(true);
    setActionError(null);
    try {
      if (editingOrder) {
        await updateOrder({ orderId: editingOrder.id, payload }).unwrap();
      } else {
        await createOrder(payload).unwrap();
      }
      setFormOpen(false);
      setEditingOrder(null);
    } catch (error) {
      setActionError(getApiErrorMessage(error, "The order request failed."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewOrder = async (order: Order) => {
    setActionError(null);
    try {
      const result = await getOrder(order.id).unwrap();
      setViewingOrder(result);
    } catch (error) {
      setActionError(getApiErrorMessage(error, "The order request failed."));
    }
  };

  const handleDeleteOrder = async (order: Order) => {
    if (!window.confirm(`Delete order ${order.orderNumber ?? order.id}?`)) {
      return;
    }
    setDeletingOrderId(order.id);
    setActionError(null);
    try {
      await deleteOrder(order.id).unwrap();
    } catch (error) {
      setActionError(getApiErrorMessage(error, "The order request failed."));
    } finally {
      setDeletingOrderId(null);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1600,
        mx: "auto",
      }}
    >
      <OrdersHeader
        filterOpen={filterOpen}
        onToggleFilter={() => setFilterOpen((prev) => !prev)}
        onNewOrder={handleNewOrder}
      />

      {loadError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {getApiErrorMessage(loadError, "Unable to load orders.")}
        </Alert>
      )}
      {actionError && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          onClose={() => setActionError(null)}
        >
          {actionError}
        </Alert>
      )}

      <OrderStats orders={orders} />
      <OrdersAnalytics />

      <OrdersManagement
        filterOpen={filterOpen}
        orders={orders}
        loading={isLoading}
        deletingOrderId={deletingOrderId}
        onView={handleViewOrder}
        onEdit={handleEditOrder}
        onDelete={handleDeleteOrder}
      />

      {formOpen && (
        <OrderFormDialog
          key={editingOrder?.id ?? "new-order"}
          open={formOpen}
          order={editingOrder}
          submitting={submitting}
          onClose={() => setFormOpen(false)}
          onSubmit={handleSaveOrder}
        />
      )}
      <OrderDetailsDialog
        order={viewingOrder}
        onClose={() => setViewingOrder(null)}
      />
    </Box>
  );
}
