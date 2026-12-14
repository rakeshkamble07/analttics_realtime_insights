"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Card,
  Chip,
  Collapse,
  Divider,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";

import {
  ClearAll,
  FilterList,
  Search,
  FileDownloadOutlined,
  ExpandMore,
  ExpandLess,
  CalendarMonth,
  PaymentsOutlined,
  AccountBalanceWalletOutlined,
} from "@mui/icons-material";

import { OrderFilterState } from "../order.types";

interface OrderFiltersProps {
  filters?: OrderFilterState;
  onFilterChange?: (key: keyof OrderFilterState, value: string) => void;
  onClearAll?: () => void;
}

const statusColors: Record<string, string> = {
  Completed: "#16A34A",
  Processing: "#D97706",
  Cancelled: "#EF4444",
  Refunded: "#8B5CF6",
};

const statusBgColors: Record<string, string> = {
  Completed: "#E8F8EF",
  Processing: "#FFF4E2",
  Cancelled: "#FFEAF3",
  Refunded: "#F3EEFF",
};

import { useTheme } from "@mui/material/styles";

export default function OrderFilters({
  filters: controlledFilters,
  onFilterChange: controlledOnFilterChange,
  onClearAll: controlledOnClearAll,
}: OrderFiltersProps = {}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [internalFilters, setInternalFilters] = useState<OrderFilterState>({
    search: "",
    status: "All Status",
    paymentMethod: "All Payments",
    amountRange: "All Amounts",
    dateRange: "All Dates",
  });

  const filters = controlledFilters ?? internalFilters;

  const [expandedSections, setExpandedSections] = useState({
    status: true,
    payment: true,
    amount: true,
    date: true,
  });

  const handleFilterChange = (key: keyof OrderFilterState, value: string) => {
    if (controlledOnFilterChange) {
      controlledOnFilterChange(key, value);
    } else {
      setInternalFilters((prev) => ({ ...prev, [key]: value }));
    }
  };

  const clearAll = () => {
    if (controlledOnClearAll) {
      controlledOnClearAll();
    } else {
      setInternalFilters({
        search: "",
        status: "All Status",
        paymentMethod: "All Payments",
        amountRange: "All Amounts",
        dateRange: "All Dates",
      });
    }
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const activeFilters = [
    filters.status !== "All Status"
      ? { key: "status", label: filters.status }
      : null,
    filters.paymentMethod !== "All Payments"
      ? { key: "paymentMethod", label: filters.paymentMethod }
      : null,
    filters.amountRange !== "All Amounts"
      ? { key: "amountRange", label: filters.amountRange }
      : null,
    filters.dateRange !== "All Dates"
      ? { key: "dateRange", label: filters.dateRange }
      : null,
    filters.search ? { key: "search", label: `"${filters.search}"` } : null,
  ].filter(Boolean) as { key: keyof OrderFilterState; label: string }[];

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        overflow: "hidden",
        backgroundColor: "background.paper",
        height: "fit-content",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid",
          borderColor: "divider",
          bgcolor: isDark ? "#131B2E" : "#fafbfc",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <FilterList sx={{ fontSize: 18, color: isDark ? "#818CF8" : "#4F2DED" }} />
          <Typography sx={{ fontSize: 14, fontWeight: 700, color: "text.primary" }}>
            Filters
          </Typography>
          {activeFilters.length > 0 && (
            <Box
              sx={{
                bgcolor: isDark ? "#6366F1" : "#4F2DED",
                color: "#fff",
                borderRadius: "50%",
                width: 20,
                height: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {activeFilters.length}
            </Box>
          )}
        </Box>

        {activeFilters.length > 0 && (
          <Button
            size="small"
            onClick={clearAll}
            startIcon={<ClearAll sx={{ fontSize: 14 }} />}
            sx={{
              fontSize: 11,
              textTransform: "none",
              color: "#EF4444",
              minWidth: 0,
              px: 1,
              "&:hover": { bgcolor: "#FEF2F2" },
            }}
          >
            Clear All
          </Button>
        )}
      </Box>

      <Box sx={{ p: 2 }}>
        {/* Active Filter Chips */}
        {activeFilters.length > 0 && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6, mb: 2 }}>
            {activeFilters.map((f) => (
              <Chip
                key={f.key}
                label={f.label}
                size="small"
                onDelete={() => {
                  const defaults: Record<string, string> = {
                    status: "All Status",
                    paymentMethod: "All Payments",
                    amountRange: "All Amounts",
                    dateRange: "All Dates",
                    search: "",
                  };
                  handleFilterChange(f.key, defaults[f.key] || "");
                }}
                sx={{
                  height: 24,
                  fontSize: 11,
                  bgcolor: "var(--accent-surface)",
                  color: "#4F2DED",
                  border: "1px solid #C7D2FE",
                  "& .MuiChip-deleteIcon": { fontSize: 14, color: "#6366F1" },
                }}
              />
            ))}
          </Box>
        )}

        {/* Search */}
        <TextField
          fullWidth
          size="small"
          placeholder="Search by ID, customer, product..."
          value={filters.search}
          onChange={(e) => handleFilterChange("search", e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ fontSize: 16, color: "var(--text-muted)" }} />
                </InputAdornment>
              ),
            },
          }}
          sx={{
            mb: 2,
            "& input": { fontSize: 12.5, py: 1, color: "text.primary" },
            "& .MuiOutlinedInput-root": {
              borderRadius: 1.5,
              bgcolor: isDark ? "#131B2E" : "#f8fafc",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: isDark ? "#1E293B" : "#E2E8F0",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: isDark ? "#334155" : "#CBD5E1",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: isDark ? "#818CF8" : "#4F2DED",
                boxShadow: "0 0 0 3px rgba(79, 45, 237, 0.1)",
              },
            },
          }}
        />

        {/* Status Filter */}
        <FilterSection
          label="ORDER STATUS"
          expanded={expandedSections.status}
          onToggle={() => toggleSection("status")}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.6 }}>
            {["All Status", "Completed", "Processing", "Cancelled", "Refunded"].map(
              (opt) => {
                const isSelected = filters.status === opt;
                const dotColor = statusColors[opt];
                const bgTint = statusBgColors[opt];

                return (
                  <Box
                    key={opt}
                    onClick={() => handleFilterChange("status", opt)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      px: 1.2,
                      py: 0.7,
                      borderRadius: 1.5,
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                      bgcolor: isSelected ? "#EEF2FF" : "transparent",
                      border: `1px solid ${
                        isSelected ? "#C7D2FE" : "transparent"
                      }`,
                      "&:hover": {
                        bgcolor: isSelected ? "#EEF2FF" : "#F8FAFC",
                      },
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      {dotColor && (
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor: dotColor,
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <Typography
                        sx={{
                          fontSize: 12,
                          fontWeight: isSelected ? 600 : 400,
                          color: isSelected ? "#4F2DED" : "#475569",
                        }}
                      >
                        {opt}
                      </Typography>
                    </Box>
                    {opt !== "All Status" && bgTint && (
                      <Box
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          bgcolor: dotColor,
                          opacity: isSelected ? 1 : 0.4,
                        }}
                      />
                    )}
                  </Box>
                );
              }
            )}
          </Box>
        </FilterSection>

        {/* Payment Method Filter */}
        <FilterSection
          label="PAYMENT METHOD"
          expanded={expandedSections.payment}
          onToggle={() => toggleSection("payment")}
        >
          <Select
            fullWidth
            size="small"
            value={filters.paymentMethod}
            onChange={(e) => handleFilterChange("paymentMethod", e.target.value)}
            sx={selectSx}
          >
            {[
              "All Payments",
              "Credit Card",
              "UPI",
              "Net Banking",
              "Wallet",
            ].map((opt) => (
              <MenuItem key={opt} value={opt} sx={{ fontSize: 12.5 }}>
                {opt}
              </MenuItem>
            ))}
          </Select>
        </FilterSection>

        {/* Amount Range Filter */}
        <FilterSection
          label="AMOUNT RANGE"
          expanded={expandedSections.amount}
          onToggle={() => toggleSection("amount")}
        >
          <Select
            fullWidth
            size="small"
            value={filters.amountRange}
            onChange={(e) => handleFilterChange("amountRange", e.target.value)}
            sx={selectSx}
          >
            {[
              "All Amounts",
              "Under ₹2,000",
              "₹2,000 - ₹5,000",
              "₹5,000 - ₹10,000",
              "Above ₹10,000",
            ].map((opt) => (
              <MenuItem key={opt} value={opt} sx={{ fontSize: 12.5 }}>
                {opt}
              </MenuItem>
            ))}
          </Select>
        </FilterSection>

        {/* Date Range Filter */}
        <FilterSection
          label="ORDER DATE"
          expanded={expandedSections.date}
          onToggle={() => toggleSection("date")}
        >
          <Select
            fullWidth
            size="small"
            value={filters.dateRange}
            onChange={(e) => handleFilterChange("dateRange", e.target.value)}
            sx={selectSx}
          >
            {[
              "All Dates",
              "Today",
              "Last 7 Days",
              "Last 30 Days",
              "Last 90 Days",
            ].map((opt) => (
              <MenuItem key={opt} value={opt} sx={{ fontSize: 12.5 }}>
                {opt}
              </MenuItem>
            ))}
          </Select>
        </FilterSection>

        <Divider sx={{ my: 2, borderColor: "divider" }} />

        {/* Export Orders CTA */}
        <Button
          fullWidth
          variant="outlined"
          startIcon={<FileDownloadOutlined sx={{ fontSize: 16 }} />}
          sx={{
            height: 38,
            textTransform: "none",
            fontSize: 13,
            fontWeight: 600,
            borderColor: "divider",
            color: "text.primary",
            borderRadius: 1.5,
            bgcolor: isDark ? "#131B2E" : "#fff",
            "&:hover": {
              borderColor: isDark ? "#818CF8" : "#4F2DED",
              color: isDark ? "#818CF8" : "#4F2DED",
              bgcolor: isDark ? "rgba(99, 102, 241, 0.15)" : "#EEF2FF",
            },
          }}
        >
          Export Orders
        </Button>
      </Box>
    </Card>
  );
}

function FilterSection({
  label,
  expanded,
  onToggle,
  children,
}: {
  label: string;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <Box sx={{ mb: 2 }}>
      <Box
        onClick={onToggle}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
          mb: 0.8,
          userSelect: "none",
        }}
      >
        <Typography
          sx={{
            fontSize: 11,
            fontWeight: 700,
            color: "text.secondary",
            letterSpacing: "0.05em",
          }}
        >
          {label}
        </Typography>
        <IconButton size="small" sx={{ p: 0.2, color: "text.secondary" }}>
          {expanded ? (
            <ExpandLess sx={{ fontSize: 16 }} />
          ) : (
            <ExpandMore sx={{ fontSize: 16 }} />
          )}
        </IconButton>
      </Box>
      <Collapse in={expanded}>{children}</Collapse>
    </Box>
  );
}

const selectSx = {
  fontSize: 12.5,
  borderRadius: 1.5,
  bgcolor: (theme: any) => theme.palette.mode === "dark" ? "#131B2E" : "#f8fafc",
  color: "text.primary",
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: (theme: any) => theme.palette.mode === "dark" ? "#1E293B" : "#E2E8F0",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: (theme: any) => theme.palette.mode === "dark" ? "#334155" : "#CBD5E1",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: (theme: any) => theme.palette.mode === "dark" ? "#818CF8" : "#4F2DED",
  },
  "& .MuiSelect-select": {
    py: 0.9,
    px: 1.2,
  },
};
