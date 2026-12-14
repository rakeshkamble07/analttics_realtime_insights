"use client";

import { useState } from "react";
import { Box } from "@mui/material";

import ProductFilters from "./ProductFilters";
import ProductsTable from "./ProductsTable";
import {
  DEFAULT_PRODUCT_FILTERS,
  ProductFilterState,
} from "../product.types";
import { Product } from "../product.types";

interface ProductsManagementProps {
  filterOpen: boolean;
  products: Product[];
  loading: boolean;
  deletingProductId: string | null;
  onView: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export default function ProductsManagement({
  filterOpen,
  products,
  loading,
  deletingProductId,
  onView,
  onEdit,
  onDelete,
}: ProductsManagementProps) {
  const [filters, setFilters] = useState<ProductFilterState>(
    DEFAULT_PRODUCT_FILTERS
  );

  const handleFilterChange = (
    key: keyof ProductFilterState,
    value: string
  ) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const handleClearAll = () => {
    setFilters(DEFAULT_PRODUCT_FILTERS);
  };
  const categories = [...new Set(products.map((product) => product.category))].sort();

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          lg: filterOpen ? "260px minmax(0, 1fr)" : "1fr",
        },
        gap: 2,
        mt: 2,
        alignItems: "start",
      }}
    >
      {filterOpen && (
        <ProductFilters
          filters={filters}
          categories={categories}
          onFilterChange={handleFilterChange}
          onClearAll={handleClearAll}
        />
      )}
      <ProductsTable
        products={products}
        filters={filters}
        categories={categories}
        loading={loading}
        deletingProductId={deletingProductId}
        onFilterChange={handleFilterChange}
        onClearAll={handleClearAll}
        onView={onView}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </Box>
  );
}
