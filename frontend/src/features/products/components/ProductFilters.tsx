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
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import {
  ClearAll,
  ExpandLess,
  ExpandMore,
  FileDownloadOutlined,
  FilterList,
  Search,
} from "@mui/icons-material";

import {
  DEFAULT_PRODUCT_FILTERS,
  ProductFilterState,
} from "../product.types";

interface ProductFiltersProps {
  filters: ProductFilterState;
  categories: string[];
  onFilterChange: (key: keyof ProductFilterState, value: string) => void;
  onClearAll: () => void;
}

const FILTER_OPTIONS = {
  status: ["All Status", "Active", "Inactive", "Low Stock", "Out of Stock"],
  priceRange: ["All Prices", "Under ₹2,000", "₹2,000 - ₹10,000", "Above ₹10,000"],
  stockRange: ["All Stock", "In Stock", "Low Stock (1-29)", "Out of Stock"],
} satisfies Record<Exclude<keyof ProductFilterState, "search" | "category">, string[]>;
const FILTER_OPTION_KEYS = ["category", "status", "priceRange", "stockRange"] as const;

const FILTER_LABELS: Record<keyof ProductFilterState, string> = {
  search: "Search",
  category: "Category",
  status: "Status",
  priceRange: "Price",
  stockRange: "Stock",
};

import { useTheme } from "@mui/material/styles";

const FILTER_DEFAULTS = DEFAULT_PRODUCT_FILTERS;

export default function ProductFilters({
  filters,
  categories,
  onFilterChange,
  onClearAll,
}: ProductFiltersProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [expandedSections, setExpandedSections] = useState({
    category: true,
    status: true,
    priceRange: true,
    stockRange: true,
  });

  const activeFilters = (Object.keys(FILTER_DEFAULTS) as (keyof ProductFilterState)[])
    .filter((key) => filters[key] !== FILTER_DEFAULTS[key])
    .map((key) => ({ key, label: `${FILTER_LABELS[key]}: ${filters[key] || "Any"}` }));

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((current) => ({
      ...current,
      [section]: !current[section],
    }));
  };

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        overflow: "hidden",
        bgcolor: "background.paper",
        height: "fit-content",
      }}
    >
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
                width: 20,
                height: 20,
                borderRadius: "50%",
                bgcolor: isDark ? "#6366F1" : "#4F2DED",
                color: "#fff",
                display: "grid",
                placeItems: "center",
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
            onClick={onClearAll}
            startIcon={<ClearAll sx={{ fontSize: 14 }} />}
            sx={{
              fontSize: 11,
              textTransform: "none",
              color: "#EF4444",
              minWidth: 0,
              px: 1,
              "&:hover": { bgcolor: isDark ? "rgba(239, 68, 68, 0.15)" : "#FEF2F2" },
            }}
          >
            Clear All
          </Button>
        )}
      </Box>

      <Box sx={{ p: 2 }}>
        {activeFilters.length > 0 && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6, mb: 2 }}>
            {activeFilters.map(({ key, label }) => (
              <Chip
                key={key}
                label={label}
                size="small"
                onDelete={() => onFilterChange(key, FILTER_DEFAULTS[key])}
                sx={{
                  height: 24,
                  fontSize: 11,
                  bgcolor: isDark ? "rgba(99, 102, 241, 0.15)" : "#EEF2FF",
                  color: isDark ? "#A78BFA" : "#4F2DED",
                  border: "1px solid",
                  borderColor: isDark ? "#4338CA" : "#C7D2FE",
                }}
              />
            ))}
          </Box>
        )}

        <TextField
          fullWidth
          size="small"
          placeholder="Search name or SKU..."
          value={filters.search}
          onChange={(event) => onFilterChange("search", event.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <Search sx={{ fontSize: 16, color: "text.secondary", mr: 1 }} />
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
              },
            },
          }}
        />

        {FILTER_OPTION_KEYS.map((key) => (
            <Box key={key} sx={{ mb: 2 }}>
              <Box
                onClick={() => toggleSection(key)}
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
                  {FILTER_LABELS[key].toUpperCase()}
                </Typography>
                <IconButton size="small" sx={{ p: 0.2, color: "text.secondary" }}>
                  {expandedSections[key] ? (
                    <ExpandLess sx={{ fontSize: 16 }} />
                  ) : (
                    <ExpandMore sx={{ fontSize: 16 }} />
                  )}
                </IconButton>
              </Box>
              <Collapse in={expandedSections[key]}>
                <Select
                  fullWidth
                  size="small"
                  value={filters[key]}
                  onChange={(event) => onFilterChange(key, event.target.value)}
                  sx={{
                    fontSize: 12.5,
                    borderRadius: 1.5,
                    bgcolor: isDark ? "#131B2E" : "#f8fafc",
                    color: "text.primary",
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: isDark ? "#1E293B" : "#E2E8F0",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: isDark ? "#334155" : "#CBD5E1",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: isDark ? "#818CF8" : "#4F2DED",
                    },
                    "& .MuiSelect-select": { py: 0.9, px: 1.2 },
                  }}
                >
                  {(key === "category"
                    ? ["All Categories", ...categories]
                    : FILTER_OPTIONS[key]
                  ).map((option) => (
                    <MenuItem key={option} value={option} sx={{ fontSize: 12.5 }}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </Collapse>
            </Box>
          ))}

        <Divider sx={{ my: 2, borderColor: "divider" }} />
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
          Export Products
        </Button>
      </Box>
    </Card>
  );
}
