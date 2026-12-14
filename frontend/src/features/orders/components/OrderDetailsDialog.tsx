"use client";

import { Box, Dialog, DialogContent, DialogTitle, Divider, Stack, Typography } from "@mui/material";

import { Order } from "../order.types";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

interface OrderDetailsDialogProps {
  order: Order | null;
  onClose: () => void;
}

export default function OrderDetailsDialog({
  order,
  onClose,
}: OrderDetailsDialogProps) {
  return (
    <Dialog open={order !== null} onClose={onClose} fullWidth maxWidth="sm">
      {order && (
        <>
          <DialogTitle>{order.orderNumber ?? order.id}</DialogTitle>
          <DialogContent>
            <Stack spacing={1.5} divider={<Divider flexItem />}>
              <Detail label="Customer" value={order.customer} />
              <Detail label="Product" value={order.product} />
              <Detail label="Date" value={order.date} />
              <Detail label="Amount" value={currency.format(order.amount)} />
              <Detail label="Status" value={order.status} />
              <Detail label="Payment method" value={order.paymentMethod} />
            </Stack>
          </DialogContent>
        </>
      )}
    </Dialog>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
      <Typography color="text.secondary">{label}</Typography>
      <Typography sx={{ textAlign: "right", overflowWrap: "anywhere" }}>
        {value}
      </Typography>
    </Box>
  );
}
