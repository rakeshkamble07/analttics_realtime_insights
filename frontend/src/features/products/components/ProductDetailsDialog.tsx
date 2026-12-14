"use client";

import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import { Product } from "../product.types";

interface ProductDetailsDialogProps {
  product: Product | null;
  onClose: () => void;
}

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export default function ProductDetailsDialog({
  product,
  onClose,
}: ProductDetailsDialogProps) {
  return (
    <Dialog open={product !== null} onClose={onClose} fullWidth maxWidth="sm">
      {product && (
        <>
          <DialogTitle>{product.name}</DialogTitle>
          <DialogContent>
            <Stack spacing={1.5} divider={<Divider flexItem />}>
              <Detail label="SKU" value={product.sku} />
              <Detail label="Category" value={product.category} />
              <Detail
                label="Price"
                value={currency.format(Number(product.price))}
              />
              <Detail label="Stock" value={String(product.stock_quantity)} />
              <Detail
                label="Status"
                value={product.is_active ? "Active" : "Inactive"}
              />
              <Detail label="Description" value={product.description || "—"} />
              <Detail label="Image URL" value={product.image_url || "—"} />
            </Stack>
          </DialogContent>
        </>
      )}
    </Dialog>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        gap: 2,
      }}
    >
      <Typography color="text.secondary">{label}</Typography>
      <Typography sx={{ textAlign: "right", overflowWrap: "anywhere" }}>
        {value}
      </Typography>
    </Box>
  );
}
