"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
} from "@mui/material";

import {
  Order,
  OrderPayload,
  OrderStatus,
  PaymentMethod,
} from "../order.types";

interface OrderFormDialogProps {
  open: boolean;
  order: Order | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (payload: OrderPayload) => Promise<void>;
}

interface FormValues {
  customer: string;
  product: string;
  amount: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
}

const STATUSES: OrderStatus[] = [
  "Processing",
  "Completed",
  "Cancelled",
  "Refunded",
];
const PAYMENT_METHODS: PaymentMethod[] = [
  "Credit Card",
  "UPI",
  "Net Banking",
  "Wallet",
];

function getInitialValues(order: Order | null): FormValues {
  return {
    customer: order?.customer ?? "",
    product: order?.product ?? "",
    amount: order?.amount.toFixed(2) ?? "",
    status: order?.status ?? "Processing",
    paymentMethod: order?.paymentMethod ?? "Credit Card",
  };
}

export default function OrderFormDialog({
  open,
  order,
  submitting,
  onClose,
  onSubmit,
}: OrderFormDialogProps) {
  const [values, setValues] = useState(() => getInitialValues(order));

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void onSubmit({
      customer: values.customer.trim(),
      product: values.product.trim(),
      amount: Number(values.amount),
      status: values.status,
      paymentMethod: values.paymentMethod,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={submitting ? undefined : onClose}
      fullWidth
      maxWidth="sm"
    >
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>{order ? "Edit order" : "Create order"}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "grid", gap: 2, pt: 1 }}>
            <TextField
              label="Customer"
              value={values.customer}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  customer: event.target.value,
                }))
              }
              required
              slotProps={{ htmlInput: { maxLength: 200 } }}
            />
            <TextField
              label="Product"
              value={values.product}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  product: event.target.value,
                }))
              }
              required
              slotProps={{ htmlInput: { maxLength: 200 } }}
            />
            <TextField
              label="Amount (INR)"
              type="number"
              value={values.amount}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  amount: event.target.value,
                }))
              }
              required
              slotProps={{ htmlInput: { min: 0, step: "0.01" } }}
            />
            <TextField
              select
              label="Status"
              value={values.status}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  status: event.target.value as OrderStatus,
                }))
              }
            >
              {STATUSES.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              label="Payment method"
              value={values.paymentMethod}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  paymentMethod: event.target.value as PaymentMethod,
                }))
              }
            >
              {PAYMENT_METHODS.map((method) => (
                <MenuItem key={method} value={method}>
                  {method}
                </MenuItem>
              ))}
            </TextField>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={submitting}>
            {submitting ? "Saving..." : order ? "Save changes" : "Create order"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
