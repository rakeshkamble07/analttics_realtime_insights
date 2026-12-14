"use client";

import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteForeverOutlined";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import ClearOutlinedIcon from "@mui/icons-material/ClearOutlined";

import { Product, ProductFilterState, ProductStatus } from "../product.types";

type SortField = "name" | "category" | "price" | "stock" | "status";
type SortDirection = "asc" | "desc" | null;

const ROWS_OPTIONS = [5, 10, 20, 50];
const STATUSES: (ProductStatus | "All Status")[] = [
  "All Status",
  "Active",
  "Inactive",
  "Low Stock",
  "Out of Stock",
];
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

const categoryColors: Record<string, string> = {
  Electronics: "#e0f2fe",
  "Home & Kitchen": "#fef3c7",
  Clothing: "#ede9fe",
};

const categoryTextColors: Record<string, string> = {
  Electronics: "#0369a1",
  "Home & Kitchen": "#c2410c",
  Clothing: "#6d28d9",
};

interface ProductsTableProps {
  products: Product[];
  filters: ProductFilterState;
  categories: string[];
  loading: boolean;
  deletingProductId: string | null;
  onFilterChange: (key: keyof ProductFilterState, value: string) => void;
  onClearAll: () => void;
  onView: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

function numericValue(value: string) {
  return Number(value.replace(/[^\d.-]/g, ""));
}

function getProductStatus(product: Product): ProductStatus {
  if (!product.is_active) return "Inactive";
  if (product.stock_quantity === 0) return "Out of Stock";
  if (product.stock_quantity < 30) return "Low Stock";
  return "Active";
}

function SortIndicator({
  active,
  direction,
}: {
  active: boolean;
  direction: SortDirection;
}) {
  if (!active || direction === null) {
    return <UnfoldMoreIcon sx={{ fontSize: 14, opacity: 0.4 }} />;
  }
  return direction === "asc" ? (
    <ArrowUpwardIcon sx={{ fontSize: 14, color: "#4F2DED" }} />
  ) : (
    <ArrowDownwardIcon sx={{ fontSize: 14, color: "#4F2DED" }} />
  );
}

export default function ProductsTable({
  products,
  filters,
  categories,
  loading,
  deletingProductId,
  onFilterChange,
  onClearAll,
  onView,
  onEdit,
  onDelete,
}: ProductsTableProps) {
  const [sort, setSort] = useState<{
    field: SortField | null;
    direction: SortDirection;
  }>({ field: null, direction: null });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query);
      const matchesCategory =
        filters.category === "All Categories" ||
        product.category === filters.category;
      const matchesStatus =
        filters.status === "All Status" ||
        getProductStatus(product) === filters.status;
      const price = numericValue(product.price);
      const matchesPrice =
        filters.priceRange === "All Prices" ||
        (filters.priceRange === "Under ₹2,000" && price < 2000) ||
        (filters.priceRange === "₹2,000 - ₹10,000" &&
          price >= 2000 &&
          price <= 10000) ||
        (filters.priceRange === "Above ₹10,000" && price > 10000);
      const matchesStock =
        filters.stockRange === "All Stock" ||
        (filters.stockRange === "In Stock" && product.stock_quantity >= 30) ||
        (filters.stockRange === "Low Stock (1-29)" &&
          product.stock_quantity > 0 &&
          product.stock_quantity < 30) ||
        (filters.stockRange === "Out of Stock" && product.stock_quantity === 0);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus &&
        matchesPrice &&
        matchesStock
      );
    });
  }, [filters, products]);

  const sorted = useMemo(() => {
    if (!sort.field || !sort.direction) return filtered;
    const field = sort.field;
    const direction = sort.direction;

    return [...filtered].sort((left, right) => {
      let leftValue: string | number;
      let rightValue: string | number;

      switch (field) {
        case "price":
          leftValue = numericValue(left.price);
          rightValue = numericValue(right.price);
          break;
        case "stock":
          leftValue = left.stock_quantity;
          rightValue = right.stock_quantity;
          break;
        case "status":
          leftValue = getProductStatus(left).toLowerCase();
          rightValue = getProductStatus(right).toLowerCase();
          break;
        default:
          leftValue = left[field].toLowerCase();
          rightValue = right[field].toLowerCase();
      }

      if (leftValue < rightValue) return direction === "asc" ? -1 : 1;
      if (leftValue > rightValue) return direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / rowsPerPage));
  const safePage = Math.min(page, totalPages - 1);
  const pageRows = sorted.slice(
    safePage * rowsPerPage,
    (safePage + 1) * rowsPerPage
  );
  const allSelected =
    pageRows.length > 0 && pageRows.every((product) => selected.has(product.id));
  const indeterminate =
    !allSelected && pageRows.some((product) => selected.has(product.id));
  const hasActiveFilters = Object.values(filters).some(
    (value) =>
      value !== "" &&
      value !== "All Categories" &&
      value !== "All Status" &&
      value !== "All Prices" &&
      value !== "All Stock"
  );

  const handleSort = (field: SortField) => {
    setSort((current) => ({
      field,
      direction:
        current.field !== field
          ? "asc"
          : current.direction === null
            ? "asc"
            : current.direction === "asc"
              ? "desc"
              : null,
    }));
    setPage(0);
  };

  const toggleAll = () => {
    setSelected((current) => {
      const next = new Set(current);
      if (allSelected) {
        pageRows.forEach((product) => next.delete(product.id));
      } else {
        pageRows.forEach((product) => next.add(product.id));
      }
      return next;
    });
  };

  const toggleProduct = (id: string) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index);
  const columns: { label: string; field: SortField | null }[] = [
    { label: "Product", field: "name" },
    { label: "Category", field: "category" },
    { label: "Price", field: "price" },
    { label: "Stock", field: "stock" },
    { label: "Status", field: "status" },
    { label: "Actions", field: null },
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        minWidth: 0,
        border: "1px solid #EAECF0",
        borderRadius: 2,
        overflow: "hidden",
        bgcolor: "var(--surface)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          gap: 1.5,
          p: 1.5,
          borderBottom: "1px solid #EAECF0",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography sx={{ fontSize: 14, fontWeight: 700 }}>
            All Products
          </Typography>
          <Box
            sx={{
              px: 1,
              py: 0.2,
              borderRadius: 5,
              bgcolor: "var(--accent-surface)",
              color: "#4F2DED",
              fontSize: 10,
              fontWeight: 700,
            }}
          >
            {filtered.length}
          </Box>
          {selected.size > 0 && (
            <Chip
              label={`${selected.size} selected`}
              size="small"
              onDelete={() => setSelected(new Set())}
              sx={{
                height: 22,
                fontSize: 10,
                bgcolor: "var(--accent-surface)",
                color: "#4F2DED",
              }}
            />
          )}
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexWrap: "wrap",
            width: { xs: "100%", sm: "auto" },
          }}
        >
          <TextField
            size="small"
            placeholder="Search products..."
            value={filters.search}
            onChange={(event) => {
              onFilterChange("search", event.target.value);
              setPage(0);
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlinedIcon sx={{ fontSize: 16, color: "var(--text-muted)" }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              width: { xs: "100%", sm: 200 },
              "& .MuiOutlinedInput-root": { height: 32, fontSize: 11 },
            }}
          />
          <Select
            size="small"
            value={filters.status}
            onChange={(event) => {
              onFilterChange("status", event.target.value);
              setPage(0);
            }}
            sx={{
              height: 32,
              minWidth: 120,
              fontSize: 11,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "var(--border)",
              },
            }}
          >
            {STATUSES.map((status) => (
              <MenuItem key={status} value={status} sx={{ fontSize: 11 }}>
                {status}
              </MenuItem>
            ))}
          </Select>
          <Select
            size="small"
            value={filters.category}
            onChange={(event) => {
              onFilterChange("category", event.target.value);
              setPage(0);
            }}
            sx={{
              height: 32,
              minWidth: 140,
              fontSize: 11,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "var(--border)",
              },
            }}
          >
            {["All Categories", ...categories].map((category) => (
              <MenuItem key={category} value={category} sx={{ fontSize: 11 }}>
                {category}
              </MenuItem>
            ))}
          </Select>
          {hasActiveFilters && (
            <Tooltip title="Clear all filters">
              <Button
                size="small"
                startIcon={<ClearOutlinedIcon sx={{ fontSize: 14 }} />}
                onClick={() => {
                  onClearAll();
                  setPage(0);
                }}
                sx={{
                  height: 32,
                  fontSize: 11,
                  textTransform: "none",
                  color: "var(--text-muted)",
                  border: "1px solid #E4E7EC",
                  borderRadius: 1,
                  px: 1.2,
                  "&:hover": { borderColor: "#4F2DED", color: "#4F2DED" },
                }}
              >
                Clear
              </Button>
            </Tooltip>
          )}
        </Box>
      </Box>

      <Box sx={{ overflowX: "auto" }}>
        <Table size="small" sx={{ minWidth: 800 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: (theme) => theme.palette.mode === "dark" ? "#131B2E" : "#FCFCFD" }}>
              <TableCell padding="checkbox">
                <Checkbox
                  size="small"
                  checked={allSelected}
                  indeterminate={indeterminate}
                  onChange={toggleAll}
                />
              </TableCell>
              {columns.map(({ label, field }) => (
                <TableCell
                  key={label}
                  onClick={() => field && handleSort(field)}
                  sx={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "text.secondary",
                    whiteSpace: "nowrap",
                    cursor: field ? "pointer" : "default",
                    userSelect: "none",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    {label}
                    {field && (
                      <SortIndicator
                        active={sort.field === field}
                        direction={sort.field === field ? sort.direction : null}
                      />
                    )}
                  </Box>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {pageRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} sx={{ py: 6, textAlign: "center" }}>
                  <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
                    {loading ? (
                      <CircularProgress size={20} />
                    ) : (
                      "No products match the selected filters."
                    )}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              pageRows.map((product) => (
                <TableRow key={product.id} hover>
                  <TableCell padding="checkbox">
                    <Checkbox
                      size="small"
                      checked={selected.has(product.id)}
                      onChange={() => toggleProduct(product.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontSize: 11, fontWeight: 600, color: "text.primary" }}>
                      {product.name}
                    </Typography>
                    <Typography sx={{ fontSize: 9, color: "text.secondary" }}>
                      SKU: {product.sku}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={product.category}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: 9,
                        bgcolor: categoryColors[product.category] ?? "#F1F5F9",
                        color: categoryTextColors[product.category] ?? "#475569",
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ fontSize: 11, fontWeight: 500 }}>
                    {currency.format(numericValue(product.price))}
                  </TableCell>
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 11,
                        fontWeight: 700,
                        color:
                          product.stock_quantity === 0
                            ? "#ef4444"
                            : product.stock_quantity < 30
                              ? "#f97316"
                              : "#16a34a",
                      }}
                    >
                      {product.stock_quantity}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={getProductStatus(product)}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: 9,
                        fontWeight: 600,
                        bgcolor:
                          getProductStatus(product) === "Active"
                            ? "#dcfce7"
                            : getProductStatus(product) === "Low Stock"
                              ? "#fef3c7"
                              : getProductStatus(product) === "Inactive"
                                ? "#e2e8f0"
                                : "#fee2e2",
                        color:
                          getProductStatus(product) === "Active"
                            ? "#15803d"
                            : getProductStatus(product) === "Low Stock"
                              ? "#b45309"
                              : getProductStatus(product) === "Inactive"
                                ? "#475569"
                                : "#dc2626",
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
                      <Tooltip title="View">
                        <IconButton
                          size="small"
                          onClick={() => onView(product)}
                          sx={{ color: "var(--text-muted)" }}
                        >
                          <VisibilityOutlinedIcon sx={{ fontSize: 15 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit">
                        <IconButton
                          size="small"
                          onClick={() => onEdit(product)}
                          sx={{ color: "var(--text-muted)" }}
                        >
                          <EditOutlinedIcon sx={{ fontSize: 15 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          disabled={deletingProductId === product.id}
                          onClick={() => onDelete(product)}
                          sx={{ color: "var(--text-muted)" }}
                        >
                          <DeleteOutlineIcon sx={{ fontSize: 15 }} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 1.5,
          px: 2,
          py: 1.4,
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Typography sx={{ fontSize: 11, color: "text.secondary" }}>
            Showing{" "}
            <strong style={{ color: "inherit" }}>
              {sorted.length === 0 ? 0 : safePage * rowsPerPage + 1}
            </strong>{" "}
            –{" "}
            <strong style={{ color: "inherit" }}>
              {Math.min((safePage + 1) * rowsPerPage, sorted.length)}
            </strong>{" "}
            of <strong style={{ color: "inherit" }}>{sorted.length}</strong>{" "}
            products
          </Typography>
          <Select
            size="small"
            value={rowsPerPage}
            onChange={(event) => {
              setRowsPerPage(Number(event.target.value));
              setPage(0);
            }}
            sx={{
              height: 26,
              fontSize: 11,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "divider",
              },
            }}
          >
            {ROWS_OPTIONS.map((count) => (
              <MenuItem key={count} value={count} sx={{ fontSize: 11 }}>
                {count} / page
              </MenuItem>
            ))}
          </Select>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.4 }}>
          <IconButton
            size="small"
            disabled={safePage === 0}
            onClick={() => setPage((current) => Math.max(0, current - 1))}
            sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1 }}
          >
            <KeyboardArrowLeftIcon sx={{ fontSize: 16 }} />
          </IconButton>
          {pageNumbers.map((pageNumber) => (
            <Button
              key={pageNumber}
              size="small"
              variant={safePage === pageNumber ? "contained" : "outlined"}
              onClick={() => setPage(pageNumber)}
              sx={{
                minWidth: 30,
                height: 30,
                fontSize: 10,
                boxShadow: "none",
                ...(safePage === pageNumber
                  ? { bgcolor: "primary.main", "&:hover": { bgcolor: "#4324D6" } }
                  : { borderColor: "divider", color: "text.secondary" }),
              }}
            >
              {pageNumber + 1}
            </Button>
          ))}
          <IconButton
            size="small"
            disabled={safePage >= totalPages - 1}
            onClick={() =>
              setPage((current) => Math.min(totalPages - 1, current + 1))
            }
            sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1 }}
          >
            <KeyboardArrowRightIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>
      </Box>
    </Paper>
  );
}
