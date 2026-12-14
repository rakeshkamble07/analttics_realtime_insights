"use client";

import { useState } from "react";
import { Alert, Box } from "@mui/material";

import ProductsHeader from "./components/ProductsHeader";
import ProductStats from "./components/ProductStats";
import ProductCharts from "./components/ProductCharts";
import ProductsManagement from "./components/ProductsManagement";
import ProductFormDialog from "./components/ProductFormDialog";
import ProductDetailsDialog from "./components/ProductDetailsDialog";
import { Product, ProductPayload } from "./product.types";
import {
  getApiErrorMessage,
  useCreateProductMutation,
  useDeleteProductMutation,
  useLazyGetProductQuery,
  useListProductsQuery,
  useUpdateProductMutation,
} from "@/lib/api";

export default function ProductsPage() {
  const [filterOpen, setFilterOpen] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const { data: products = [], error: loadError, isLoading } =
    useListProductsQuery();
  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();
  const [getProduct] = useLazyGetProductQuery();

  const handleAddProduct = () => {
    setActionError(null);
    setEditingProduct(null);
    setFormOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setActionError(null);
    setEditingProduct(product);
    setFormOpen(true);
  };

  const handleSaveProduct = async (payload: ProductPayload) => {
    setSubmitting(true);
    setActionError(null);
    try {
      if (editingProduct) {
        await updateProduct({
          productId: editingProduct.id,
          payload,
        }).unwrap();
      } else {
        await createProduct(payload).unwrap();
      }
      setFormOpen(false);
      setEditingProduct(null);
    } catch (error) {
      setActionError(getApiErrorMessage(error, "The product request failed."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewProduct = async (product: Product) => {
    setActionError(null);
    try {
      const result = await getProduct(product.id).unwrap();
      setViewingProduct(result);
    } catch (error) {
      setActionError(getApiErrorMessage(error, "The product request failed."));
    }
  };

  const handleDeleteProduct = async (product: Product) => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
      return;
    }
    setDeletingProductId(product.id);
    setActionError(null);
    try {
      await deleteProduct(product.id).unwrap();
    } catch (error) {
      setActionError(getApiErrorMessage(error, "The product request failed."));
    } finally {
      setDeletingProductId(null);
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
      <ProductsHeader
        filterOpen={filterOpen}
        onToggleFilter={() => setFilterOpen((prev) => !prev)}
        onAddProduct={handleAddProduct}
      />

      {loadError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {getApiErrorMessage(loadError, "Unable to load products.")}
        </Alert>
      )}
      {actionError && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setActionError(null)}>
          {actionError}
        </Alert>
      )}

      <ProductStats products={products} />
      <ProductCharts />

      <ProductsManagement
        filterOpen={filterOpen}
        products={products}
        loading={isLoading}
        deletingProductId={deletingProductId}
        onView={handleViewProduct}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
      />

      {formOpen && (
        <ProductFormDialog
          key={editingProduct?.id ?? "new-product"}
          open={formOpen}
          product={editingProduct}
          submitting={submitting}
          onClose={() => setFormOpen(false)}
          onSubmit={handleSaveProduct}
        />
      )}
      <ProductDetailsDialog
        product={viewingProduct}
        onClose={() => setViewingProduct(null)}
      />
    </Box>
  );
}
