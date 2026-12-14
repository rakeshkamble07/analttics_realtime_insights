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
import FilterListOutlinedIcon from "@mui/icons-material/FilterListOutlined";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import ClearOutlinedIcon from "@mui/icons-material/ClearOutlined";

import {
  Order,
  OrderFilterState,
  OrderStatus,
  PaymentMethod,
} from "@/features/orders/order.types";
import OrderStatusChip from "./OrderStatusChip";

type SortField = "id" | "customer" | "date" | "amount" | "status";
type SortDir = "asc" | "desc" | null;

const ALL = "All";
const ROWS_OPTIONS = [5, 10, 20, 50];

const STATUSES: (OrderStatus | typeof ALL)[] = [
  ALL,
  "Completed",
  "Processing",
  "Cancelled",
  "Refunded",
];

const PAYMENT_METHODS: (PaymentMethod | typeof ALL)[] = [
  ALL,
  "Credit Card",
  "UPI",
  "Net Banking",
  "Wallet",
];

interface SortState {
  field: SortField | null;
  dir: SortDir;
}

function nextDir(current: SortDir): SortDir {
  if (current === null) return "asc";
  if (current === "asc") return "desc";
  return null;
}

function SortIcon({ field, sort }: { field: SortField; sort: SortState }) {
  if (sort.field !== field || sort.dir === null)
    return <UnfoldMoreIcon sx={{ fontSize: 14, opacity: 0.4 }} />;
  if (sort.dir === "asc")
    return <ArrowUpwardIcon sx={{ fontSize: 14, color: "#4F2DED" }} />;
  return <ArrowDownwardIcon sx={{ fontSize: 14, color: "#4F2DED" }} />;
}

const COLUMNS: { label: string; field: SortField | null }[] = [
  { label: "Order ID", field: "id" },
  { label: "Customer", field: "customer" },
  { label: "Date", field: "date" },
  { label: "Product", field: null },
  { label: "Amount", field: "amount" },
  { label: "Status", field: "status" },
  { label: "Payment", field: null },
  { label: "Actions", field: null },
];

export interface OrdersTableProps {
  orders: Order[];
  loading: boolean;
  deletingOrderId: string | null;
  filters?: OrderFilterState;
  onFilterChange?: (key: keyof OrderFilterState, value: string) => void;
  onClearAll?: () => void;
  onView: (order: Order) => void;
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
}

export default function OrdersTable({
  orders,
  loading,
  deletingOrderId,
  filters: controlledFilters,
  onFilterChange,
  onClearAll,
  onView,
  onEdit,
  onDelete,
}: OrdersTableProps) {
  const [internalSearch, setInternalSearch] = useState("");
  const [internalStatus, setInternalStatus] = useState<OrderStatus | typeof ALL>(ALL);
  const [internalPayment, setInternalPayment] = useState<PaymentMethod | typeof ALL>(ALL);
  const [sort, setSort] = useState<SortState>({ field: null, dir: null });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const search =
    controlledFilters?.search !== undefined ? controlledFilters.search : internalSearch;
  const statusFilter =
    controlledFilters?.status !== undefined
      ? controlledFilters.status === "All Status"
        ? ALL
        : (controlledFilters.status as OrderStatus)
      : internalStatus;
  const paymentFilter =
    controlledFilters?.paymentMethod !== undefined
      ? controlledFilters.paymentMethod === "All Payments"
        ? ALL
        : (controlledFilters.paymentMethod as PaymentMethod)
      : internalPayment;

  const handleSearchChange = (val: string) => {
    if (onFilterChange) {
      onFilterChange("search", val);
    } else {
      setInternalSearch(val);
    }
    setPage(0);
  };

  const handleStatusChange = (val: OrderStatus | typeof ALL) => {
    if (onFilterChange) {
      onFilterChange("status", val === ALL ? "All Status" : val);
    } else {
      setInternalStatus(val);
    }
    setPage(0);
  };

  const handlePaymentChange = (val: PaymentMethod | typeof ALL) => {
    if (onFilterChange) {
      onFilterChange("paymentMethod", val === ALL ? "All Payments" : val);
    } else {
      setInternalPayment(val);
    }
    setPage(0);
  };

  const clearFilters = () => {
    if (onClearAll) {
      onClearAll();
    } else {
      setInternalSearch("");
      setInternalStatus(ALL);
      setInternalPayment(ALL);
    }
    setSort({ field: null, dir: null });
    setPage(0);
  };

  /* ── Filter ── */
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();

    return orders.filter((o) => {
      const matchSearch =
        !q ||
        (o.orderNumber ?? o.id).toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.product.toLowerCase().includes(q) ||
        o.status.toLowerCase().includes(q);

      const matchStatus = statusFilter === ALL || o.status === statusFilter;
      const matchPayment =
        paymentFilter === ALL || o.paymentMethod === paymentFilter;

      let matchAmount = true;
      if (
        controlledFilters?.amountRange &&
        controlledFilters.amountRange !== "All Amounts"
      ) {
        if (controlledFilters.amountRange === "Under ₹2,000") {
          matchAmount = o.amount < 2000;
        } else if (controlledFilters.amountRange === "₹2,000 - ₹5,000") {
          matchAmount = o.amount >= 2000 && o.amount <= 5000;
        } else if (controlledFilters.amountRange === "₹5,000 - ₹10,000") {
          matchAmount = o.amount > 5000 && o.amount <= 10000;
        } else if (controlledFilters.amountRange === "Above ₹10,000") {
          matchAmount = o.amount > 10000;
        }
      }

      return matchSearch && matchStatus && matchPayment && matchAmount;
    });
  }, [
    orders,
    search,
    statusFilter,
    paymentFilter,
    controlledFilters,
  ]);


  /* ── Sort ── */
  const sorted = useMemo(() => {
    if (!sort.field || !sort.dir) return filtered;

    return [...filtered].sort((a, b) => {
      let aVal: string | number = "";
      let bVal: string | number = "";

      switch (sort.field) {
        case "id":
          aVal = a.orderNumber ?? a.id;
          bVal = b.orderNumber ?? b.id;
          break;
        case "customer":
          aVal = a.customer.toLowerCase();
          bVal = b.customer.toLowerCase();
          break;
        case "date":
          aVal = new Date(a.createdAt ?? a.date).getTime();
          bVal = new Date(b.createdAt ?? b.date).getTime();
          break;
        case "amount":
          aVal = a.amount;
          bVal = b.amount;
          break;
        case "status":
          aVal = a.status;
          bVal = b.status;
          break;
      }

      if (aVal < bVal) return sort.dir === "asc" ? -1 : 1;
      if (aVal > bVal) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, sort]);

  /* ── Pagination ── */
  const totalPages = Math.max(1, Math.ceil(sorted.length / rowsPerPage));
  const safePage = Math.min(page, totalPages - 1);
  const pageRows = sorted.slice(safePage * rowsPerPage, (safePage + 1) * rowsPerPage);

  const handleSort = (field: SortField | null) => {
    if (!field) return;
    setSort((prev) => ({
      field,
      dir: prev.field === field ? nextDir(prev.dir) : "asc",
    }));
    setPage(0);
  };

  const handlePageChange = (next: number) => {
    setPage(Math.max(0, Math.min(next, totalPages - 1)));
  };

  const handleRowsPerPage = (value: number) => {
    setRowsPerPage(value);
    setPage(0);
  };

  const isFiltered =
    search !== "" ||
    statusFilter !== ALL ||
    paymentFilter !== ALL ||
    Boolean(controlledFilters?.amountRange && controlledFilters.amountRange !== "All Amounts") ||
    Boolean(controlledFilters?.dateRange && controlledFilters.dateRange !== "All Dates");

  /* ── Selection ── */
  const allSelected =
    pageRows.length > 0 && pageRows.every((r) => selected.has(r.id));
  const indeterminate =
    !allSelected && pageRows.some((r) => selected.has(r.id));

  const toggleAll = () => {
    const next = new Set(selected);
    if (allSelected) {
      pageRows.forEach((r) => next.delete(r.id));
    } else {
      pageRows.forEach((r) => next.add(r.id));
    }
    setSelected(next);
  };

  const toggleRow = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelected(next);
  };

  /* ── Pagination page numbers ── */
  const getPageNumbers = () => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 7) {
      for (let i = 0; i < totalPages; i++) pages.push(i);
    } else {
      pages.push(0);
      if (safePage > 2) pages.push("...");
      const start = Math.max(1, safePage - 1);
      const end = Math.min(totalPages - 2, safePage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (safePage < totalPages - 3) pages.push("...");
      pages.push(totalPages - 1);
    }
    return pages;
  };

  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid #EAECF0",
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      {/* ── Table Toolbar ── */}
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
            All Orders
          </Typography>
          <Box
            sx={{
              px: 1,
              py: 0.2,
              borderRadius: 5,
              backgroundColor: "var(--accent-surface)",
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
                backgroundColor: "var(--accent-surface)",
                color: "#4F2DED",
              }}
            />
          )}
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
          {/* Search */}
          <TextField
            size="small"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlinedIcon
                      sx={{ fontSize: 16, color: "var(--text-muted)" }}
                    />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              width: 220,
              "& .MuiOutlinedInput-root": {
                height: 32,
                fontSize: 11,
              },
            }}
          />

          {/* Status Filter */}
          <Select
            size="small"
            value={statusFilter}
            onChange={(e) => handleStatusChange(e.target.value as OrderStatus | typeof ALL)}
            sx={{
              height: 32,
              fontSize: 11,
              minWidth: 120,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "var(--border)",
              },
            }}
          >
            {STATUSES.map((s) => (
              <MenuItem key={s} value={s} sx={{ fontSize: 11 }}>
                {s === ALL ? "All Status" : s}
              </MenuItem>
            ))}
          </Select>

          {/* Payment Filter */}
          <Select
            size="small"
            value={paymentFilter}
            onChange={(e) => handlePaymentChange(e.target.value as PaymentMethod | typeof ALL)}
            sx={{
              height: 32,
              fontSize: 11,
              minWidth: 130,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "var(--border)",
              },
            }}
          >
            {PAYMENT_METHODS.map((p) => (
              <MenuItem key={p} value={p} sx={{ fontSize: 11 }}>
                {p === ALL ? "All Payments" : p}
              </MenuItem>
            ))}
          </Select>


          {/* Clear Filters */}
          {isFiltered && (
            <Tooltip title="Clear all filters">
              <Button
                size="small"
                startIcon={<ClearOutlinedIcon sx={{ fontSize: 14 }} />}
                onClick={clearFilters}
                sx={{
                  height: 32,
                  fontSize: 11,
                  textTransform: "none",
                  color: "var(--text-muted)",
                  borderColor: "var(--border)",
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

      {/* ── Table ── */}
      <Box sx={{ overflowX: "auto" }}>
        <Table
          size="small"
          sx={{
            minWidth: 1050,
          }}
        >
          <TableHead>
            <TableRow sx={{ backgroundColor: (theme) => theme.palette.mode === "dark" ? "#131B2E" : "#FCFCFD" }}>
              <TableCell padding="checkbox">
                <Checkbox
                  size="small"
                  checked={allSelected}
                  indeterminate={indeterminate}
                  onChange={toggleAll}
                />
              </TableCell>

              {COLUMNS.map((col) => (
                <TableCell
                  key={col.label}
                  onClick={() => col.field && handleSort(col.field)}
                  sx={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "text.secondary",
                    whiteSpace: "nowrap",
                    cursor: col.field ? "pointer" : "default",
                    userSelect: "none",
                    "&:hover": col.field
                      ? { color: "primary.main" }
                      : {},
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    {col.label}
                    {col.field && (
                      <SortIcon field={col.field} sort={sort} />
                    )}
                  </Box>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {pageRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} sx={{ py: 8, textAlign: "center" }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    {loading ? (
                      <CircularProgress size={28} />
                    ) : (
                      <>
                        <FilterListOutlinedIcon
                          sx={{ fontSize: 36, color: "#D0D5DD" }}
                        />
                        <Typography sx={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 600 }}>
                          No orders found
                        </Typography>
                        <Typography sx={{ fontSize: 11, color: "#98A2B3" }}>
                          Try adjusting your search or filters.
                        </Typography>
                        {isFiltered && (
                          <Button
                            size="small"
                            onClick={clearFilters}
                            sx={{
                              mt: 1,
                              fontSize: 11,
                              textTransform: "none",
                              color: "#4F2DED",
                            }}
                          >
                            Clear filters
                          </Button>
                        )}
                      </>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              pageRows.map((order) => (
                <TableRow
                  key={order.id}
                  hover
                  selected={selected.has(order.id)}
                  sx={{
                    "& td": { borderBottom: "1px solid", borderColor: "divider" },
                    "&.Mui-selected": { backgroundColor: (theme) => theme.palette.mode === "dark" ? "#1E1B4B" : "#F9F5FF" },
                    "&.Mui-selected:hover": { backgroundColor: (theme) => theme.palette.mode === "dark" ? "#2E2868" : "#F3EEFF" },
                    "&:last-child td": { borderBottom: 0 },
                  }}
                >
                  <TableCell padding="checkbox">
                    <Checkbox
                      size="small"
                      checked={selected.has(order.id)}
                      onChange={() => toggleRow(order.id)}
                    />
                  </TableCell>

                  {/* Order ID */}
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: (theme) => theme.palette.mode === "dark" ? "#818CF8" : "#4F2DED",
                        fontFamily: "monospace",
                      }}
                    >
                      {order.orderNumber ?? order.id}
                    </Typography>
                  </TableCell>

                  {/* Customer */}
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          background:
                            "linear-gradient(135deg, #4F2DED 0%, #7C3AED 100%)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 10,
                          fontWeight: 700,
                          color: "#fff",
                          flexShrink: 0,
                        }}
                      >
                        {order.customer
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </Box>
                      <Typography sx={{ fontSize: 11, color: "text.primary", fontWeight: 500 }}>
                        {order.customer}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* Date */}
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 10,
                        color: "text.secondary",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {order.date}
                    </Typography>
                  </TableCell>

                  {/* Product */}
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 10,
                        color: "text.primary",
                        maxWidth: 160,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {order.product}
                    </Typography>
                  </TableCell>

                  {/* Amount */}
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "text.primary",
                      }}
                    >
                      ₹{order.amount.toLocaleString("en-IN")}
                    </Typography>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <OrderStatusChip status={order.status} />
                  </TableCell>

                  {/* Payment Method */}
                  <TableCell>
                    <Typography sx={{ fontSize: 10, color: "text.secondary" }}>
                      {order.paymentMethod}
                    </Typography>
                  </TableCell>

                  {/* Actions */}
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
                      <Tooltip title="View">
                        <IconButton
                          size="small"
                          onClick={() => onView(order)}
                          sx={{
                            color: "var(--text-muted)",
                            "&:hover": {
                              color: "#4F2DED",
                              backgroundColor: "var(--accent-surface)",
                            },
                          }}
                        >
                          <VisibilityOutlinedIcon sx={{ fontSize: 15 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit">
                        <IconButton
                          size="small"
                          onClick={() => onEdit(order)}
                          sx={{
                            color: "var(--text-muted)",
                            "&:hover": {
                              color: "#4F2DED",
                              backgroundColor: "var(--accent-surface)",
                            },
                          }}
                        >
                          <EditOutlinedIcon sx={{ fontSize: 15 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          disabled={deletingOrderId === order.id}
                          onClick={() => onDelete(order)}
                          sx={{
                            color: "var(--text-muted)",
                            "&:hover": {
                              color: "#EF4444",
                              backgroundColor: "#FFF1F1",
                            },
                          }}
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

      {/* ── Pagination Footer ── */}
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
        {/* Left: rows info + rows per page */}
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
            of{" "}
            <strong style={{ color: "inherit" }}>{sorted.length}</strong> orders
          </Typography>

          <Select
            size="small"
            value={rowsPerPage}
            onChange={(e) => handleRowsPerPage(Number(e.target.value))}
            sx={{
              height: 26,
              fontSize: 11,
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "divider" },
            }}
          >
            {ROWS_OPTIONS.map((n) => (
              <MenuItem key={n} value={n} sx={{ fontSize: 11 }}>
                {n} / page
              </MenuItem>
            ))}
          </Select>
        </Box>

        {/* Right: page nav */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.4 }}>
          <IconButton
            size="small"
            disabled={safePage === 0}
            onClick={() => handlePageChange(safePage - 1)}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1,
              "&:disabled": { opacity: 0.4 },
            }}
          >
            <KeyboardArrowLeftIcon sx={{ fontSize: 16 }} />
          </IconButton>

          {getPageNumbers().map((p, idx) =>
            p === "..." ? (
              <Typography
                key={`ellipsis-${idx}`}
                sx={{
                  px: 0.5,
                  fontSize: 11,
                  color: "text.secondary",
                  lineHeight: 1,
                }}
              >
                …
              </Typography>
            ) : (
              <IconButton
                key={p}
                size="small"
                onClick={() => handlePageChange(p as number)}
                sx={{
                  width: 28,
                  height: 28,
                  border: "1px solid",
                  borderRadius: 1,
                  fontSize: 11,
                  fontWeight: safePage === p ? 700 : 400,
                  borderColor: safePage === p ? "primary.main" : "divider",
                  backgroundColor: safePage === p ? "primary.main" : "transparent",
                  color: safePage === p ? "#fff" : "text.primary",
                  "&:hover": {
                    backgroundColor: safePage === p ? "#3d1fd4" : "action.hover",
                    borderColor: "primary.main",
                    color: safePage === p ? "#fff" : "primary.main",
                  },
                }}
              >
                {(p as number) + 1}
              </IconButton>
            )
          )}

          <IconButton
            size="small"
            disabled={safePage >= totalPages - 1}
            onClick={() => handlePageChange(safePage + 1)}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1,
              "&:disabled": { opacity: 0.4 },
            }}
          >
            <KeyboardArrowRightIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>
      </Box>
    </Paper>
  );
}
