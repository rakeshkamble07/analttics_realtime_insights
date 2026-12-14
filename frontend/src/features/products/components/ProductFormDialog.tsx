"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  TextField,
} from "@mui/material";

import { Product, ProductFormValues, ProductPayload } from "../product.types";

interface ProductFormDialogProps {
  open: boolean;
  product: Product | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (payload: ProductPayload) => Promise<void>;
}

function getInitialValues(product: Product | null): ProductFormValues {
  return {
    sku: product?.sku ?? "",
    name: product?.name ?? "",
    description: product?.description ?? "",
    category: product?.category ?? "",
    price: product?.price ?? "",
    stock_quantity: product?.stock_quantity ?? 0,
    image_url: product?.image_url ?? "",
    is_active: product?.is_active ?? true,
  };
}

export default function ProductFormDialog({
  open,
  product,
  submitting,
  onClose,
  onSubmit,
}: ProductFormDialogProps) {
  const [values, setValues] = useState(() => getInitialValues(product));

  const handleChange =
    (field: keyof ProductFormValues) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value =
        field === "stock_quantity"
          ? Number(event.target.value)
          : field === "is_active"
            ? event.target.checked
            : event.target.value;
      setValues((current) => ({ ...current, [field]: value }));
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void onSubmit({
      ...values,
      description: values.description.trim() || null,
      image_url: values.image_url.trim() || null,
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
        <DialogTitle>{product ? "Edit product" : "Add product"}</DialogTitle>
        <DialogContent>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
              pt: 1,
            }}
          >
            <TextField
              label="SKU"
              value={values.sku}
              onChange={handleChange("sku")}
              required
              slotProps={{ htmlInput: { maxLength: 64 } }}
            />
            <TextField
              label="Product name"
              value={values.name}
              onChange={handleChange("name")}
              required
              slotProps={{ htmlInput: { maxLength: 200 } }}
            />
            <TextField
              label="Category"
              value={values.category}
              onChange={handleChange("category")}
              required
              slotProps={{ htmlInput: { maxLength: 100 } }}
            />
            <TextField
              label="Price (INR)"
              type="number"
              value={values.price}
              onChange={handleChange("price")}
              required
              slotProps={{ htmlInput: { min: 0, step: "0.01" } }}
            />
            <TextField
              label="Stock quantity"
              type="number"
              value={values.stock_quantity}
              onChange={handleChange("stock_quantity")}
              required
              slotProps={{ htmlInput: { min: 0, step: 1 } }}
            />
            <TextField
              label="Image URL"
              value={values.image_url}
              onChange={handleChange("image_url")}
              slotProps={{ htmlInput: { maxLength: 2048 } }}
            />
            <TextField
              label="Description"
              value={values.description}
              onChange={handleChange("description")}
              multiline
              minRows={3}
              sx={{ gridColumn: { sm: "1 / -1" } }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={values.is_active}
                  onChange={handleChange("is_active")}
                />
              }
              label="Active"
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={submitting}>
            {submitting ? "Saving..." : product ? "Save changes" : "Create product"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
