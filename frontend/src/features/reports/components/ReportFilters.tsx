"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Card,
  Chip,
  Collapse,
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
  FilterList,
  Search,
} from "@mui/icons-material";

export interface ReportFiltersState {
  search: string;
  type: string;
  status: string;
  format: string;
}

interface ReportFiltersProps {
  filters: ReportFiltersState;
  onFilterChange: (key: keyof ReportFiltersState, value: string) => void;
  onClearAll: () => void;
}

const DEFAULTS: ReportFiltersState = {
  search: "",
  type: "All Types",
  status: "All Status",
  format: "All Formats",
};

const OPTIONS: Record<Exclude<keyof ReportFiltersState, "search">, string[]> = {
  type: ["All Types", "Sales", "Financial", "User", "Product", "Orders"],
  status: ["All Status", "Completed", "Failed"],
  format: ["All Formats", "PDF", "Excel", "CSV"],
};

const LABELS: Record<keyof ReportFiltersState, string> = {
  search: "Search",
  type: "Report Type",
  status: "Status",
  format: "Format",
};

import { useTheme } from "@mui/material/styles";

export default function ReportFilters({
  filters,
  onFilterChange,
  onClearAll,
}: ReportFiltersProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [expanded, setExpanded] = useState({
    type: true,
    status: true,
    format: true,
  });

  const activeFilters = (Object.keys(DEFAULTS) as (keyof ReportFiltersState)[])
    .filter((key) => filters[key] !== DEFAULTS[key])
    .map((key) => ({ key, label: `${LABELS[key]}: ${filters[key] || "Any"}` }));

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
              minWidth: 0,
              px: 1,
              fontSize: 11,
              textTransform: "none",
              color: "#EF4444",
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
                onDelete={() => onFilterChange(key, DEFAULTS[key])}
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
          placeholder="Search reports or people..."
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

        {(Object.keys(OPTIONS) as (keyof typeof OPTIONS)[]).map((key) => (
          <Box key={key} sx={{ mb: 2 }}>
            <Box
              onClick={() =>
                setExpanded((current) => ({
                  ...current,
                  [key]: !current[key],
                }))
              }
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
                {LABELS[key].toUpperCase()}
              </Typography>
              <IconButton size="small" sx={{ p: 0.2, color: "text.secondary" }}>
                {expanded[key] ? (
                  <ExpandLess sx={{ fontSize: 16 }} />
                ) : (
                  <ExpandMore sx={{ fontSize: 16 }} />
                )}
              </IconButton>
            </Box>
            <Collapse in={expanded[key]}>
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
                {OPTIONS[key].map((option) => (
                  <MenuItem key={option} value={option} sx={{ fontSize: 12.5 }}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
            </Collapse>
          </Box>
        ))}
      </Box>
    </Card>
  );
}
