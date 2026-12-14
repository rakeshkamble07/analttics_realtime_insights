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
  CalendarMonth,
  ClearAll,
  FilterList,
  Search,
  FileDownloadOutlined,
  ExpandMore,
  ExpandLess,
} from "@mui/icons-material";

export interface FilterState {
  search: string;
  role: string;
  status: string;
  country: string;
  joinedDate: string;
}

interface UserFiltersProps {
  filters?: FilterState;
  onFilterChange?: (key: keyof FilterState, value: string) => void;
  onClearAll?: () => void;
}

const roleColors: Record<string, string> = {
  Admin: "#8B5CF6",
  Manager: "#3B82F6",
  Editor: "#22C55E",
  Viewer: "#F59E0B",
  Customer: "#EC4899",
};

const countryFlags: Record<string, string> = {
  India: "🇮🇳",
  "United States": "🇺🇸",
  Brazil: "🇧🇷",
  "United Kingdom": "🇬🇧",
  Canada: "🇨🇦",
};

import { useTheme } from "@mui/material/styles";

export default function UserFilters({
  filters: controlledFilters,
  onFilterChange: controlledOnFilterChange,
  onClearAll: controlledOnClearAll,
}: UserFiltersProps = {}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [internalFilters, setInternalFilters] = useState<FilterState>({
    search: "",
    role: "All Roles",
    status: "All Status",
    country: "All Countries",
    joinedDate: "",
  });

  const filters = controlledFilters ?? internalFilters;

  const [expandedSections, setExpandedSections] = useState({
    role: true,
    status: true,
    country: true,
    date: true,
  });

  const handleFilterChange = (key: keyof FilterState, value: string) => {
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
        role: "All Roles",
        status: "All Status",
        country: "All Countries",
        joinedDate: "",
      });
    }
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const activeFilters = [
    filters.role !== "All Roles" ? { key: "role", label: filters.role } : null,
    filters.status !== "All Status" ? { key: "status", label: filters.status } : null,
    filters.country !== "All Countries" ? { key: "country", label: filters.country } : null,
    filters.joinedDate ? { key: "joinedDate", label: filters.joinedDate } : null,
    filters.search ? { key: "search", label: `"${filters.search}"` } : null,
  ].filter(Boolean) as { key: keyof FilterState; label: string }[];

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
              "&:hover": {
                bgcolor: isDark ? "rgba(239, 68, 68, 0.12)" : "#FEF2F2",
              },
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
                    role: "All Roles",
                    status: "All Status",
                    country: "All Countries",
                    joinedDate: "",
                    search: "",
                  };
                  handleFilterChange(f.key, defaults[f.key] || "");
                }}
                sx={{
                  height: 24,
                  fontSize: 11,
                  bgcolor: "var(--accent-surface)",
                  color: "primary.main",
                  border: "1px solid",
                  borderColor: isDark ? "primary.dark" : "#C7D2FE",
                  "& .MuiChip-deleteIcon": {
                    fontSize: 14,
                    color: "primary.main",
                  },
                }}
              />
            ))}
          </Box>
        )}

        {/* Search */}
        <TextField
          fullWidth
          size="small"
          placeholder="Search users..."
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

        {/* Role Filter */}
        <FilterSection
          label="ROLE"
          expanded={expandedSections.role}
          onToggle={() => toggleSection("role")}
        >
          <Select
            fullWidth
            size="small"
            value={filters.role}
            onChange={(e) => handleFilterChange("role", e.target.value)}
            sx={selectSx}
          >
            {["All Roles", "Admin", "Manager", "Editor", "Viewer", "Customer"].map(
              (opt) => (
                <MenuItem key={opt} value={opt} sx={{ fontSize: 12.5 }}>
                  {opt !== "All Roles" && (
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        bgcolor: roleColors[opt] || "#94A3B8",
                        mr: 1,
                        display: "inline-block",
                      }}
                    />
                  )}
                  {opt}
                </MenuItem>
              )
            )}
          </Select>
        </FilterSection>

        {/* Status Filter */}
        <FilterSection
          label="STATUS"
          expanded={expandedSections.status}
          onToggle={() => toggleSection("status")}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.6 }}>
            {["All Status", "Active", "Inactive", "Banned"].map((opt) => {
              const isSelected = filters.status === opt;
              const dotColor =
                opt === "Active"
                  ? "#22C55E"
                  : opt === "Inactive"
                  ? "#94A3B8"
                  : opt === "Banned"
                  ? "#EF4444"
                  : undefined;

              return (
                <Box
                  key={opt}
                  onClick={() => handleFilterChange("status", opt)}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    px: 1.2,
                    py: 0.7,
                    borderRadius: 1.5,
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                    bgcolor: isSelected ? "action.selected" : "transparent",
                    border: "1px solid",
                    borderColor: isSelected ? "primary.main" : "transparent",
                    "&:hover": {
                      bgcolor: isSelected ? "action.selected" : "action.hover",
                    },
                  }}
                >
                  {dotColor && (
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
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
                      color: isSelected ? "primary.main" : "text.secondary",
                    }}
                  >
                    {opt}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </FilterSection>

        {/* Country Filter */}
        <FilterSection
          label="COUNTRY"
          expanded={expandedSections.country}
          onToggle={() => toggleSection("country")}
        >
          <Select
            fullWidth
            size="small"
            value={filters.country}
            onChange={(e) => handleFilterChange("country", e.target.value)}
            sx={selectSx}
          >
            {[
              "All Countries",
              "India",
              "United States",
              "Brazil",
              "United Kingdom",
              "Canada",
            ].map((opt) => (
              <MenuItem key={opt} value={opt} sx={{ fontSize: 12.5 }}>
                {countryFlags[opt] ? `${countryFlags[opt]} ` : ""}
                {opt}
              </MenuItem>
            ))}
          </Select>
        </FilterSection>

        {/* Joined Date */}
        <FilterSection
          label="JOINED DATE"
          expanded={expandedSections.date}
          onToggle={() => toggleSection("date")}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Select date range"
            value={filters.joinedDate}
            onChange={(e) => handleFilterChange("joinedDate", e.target.value)}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <CalendarMonth sx={{ fontSize: 16, color: "var(--text-muted)" }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              "& input": { fontSize: 12, py: 0.9 },
              "& .MuiOutlinedInput-root": {
                borderRadius: 1.5,
                bgcolor: "var(--surface-muted)",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "var(--border)",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "var(--border)",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4F2DED",
                },
              },
            }}
          />
        </FilterSection>

        <Divider sx={{ my: 2, borderColor: "divider" }} />

        {/* Export Button */}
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
          Export Users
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
  bgcolor: "var(--surface-muted)",
  color: "text.primary",
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--border)" },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "text.secondary",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "primary.main",
  },
  "& .MuiSelect-select": {
    py: 0.9,
    px: 1.2,
  },
};
