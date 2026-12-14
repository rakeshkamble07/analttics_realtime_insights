"use client";

import React from "react";
import {
  Box,
  Button,
  Chip,
  FormControl,
  MenuItem,
  Paper,
  Select,
  Typography,
} from "@mui/material";

import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import SmsOutlinedIcon from "@mui/icons-material/SmsOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FilterListOutlinedIcon from "@mui/icons-material/FilterListOutlined";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";

import { data } from "@/data/notifications";

interface Props {
  type: string;
  priority: string;
  status: string;
  recipient: string;
  setType: (value: string) => void;
  setPriority: (value: string) => void;
  setStatus: (value: string) => void;
  setRecipient: (value: string) => void;
  onClear: () => void;
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const isSelected = !value.startsWith("All");

  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        sx={{
          mb: 0.75,
          fontSize: 11,
          fontWeight: 600,
          color: isSelected ? "#4F2DED" : "#475569",
          letterSpacing: "0.03em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </Typography>

      <FormControl fullWidth size="small">
        <Select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          sx={{
            height: 38,
            fontSize: 12.5,
            borderRadius: 1.5,
            bgcolor: isSelected ? "#F5F3FF" : "#F8FAFC",
            color: "var(--text-primary)",
            fontWeight: isSelected ? 600 : 400,
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: isSelected ? "#C4B5FD" : "#E2E8F0",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: isSelected ? "#8B5CF6" : "#CBD5E1",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#4F2DED",
              borderWidth: "1.5px",
            },
            "& .MuiSelect-select": {
              py: 0.9,
              px: 1.25,
              display: "flex",
              alignItems: "center",
            },
          }}
        >
          {options.map((option) => (
            <MenuItem
              key={option}
              value={option}
              sx={{
                fontSize: 12.5,
                fontWeight: option === value ? 600 : 400,
                color: option === value ? "#4F2DED" : "#1E293B",
                bgcolor: option === value ? "#EEF2FF !important" : "transparent",
              }}
            >
              {option}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}

function PreferenceItem({
  icon,
  iconColor,
  iconBg,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  iconColor: string;
  iconBg: string;
  title: string;
  subtitle: string;
}) {
  return (
    <Box
      component="button"
      type="button"
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1.25,
        p: 1,
        borderRadius: 1.5,
        border: "1px solid transparent",
        bgcolor: "transparent",
        cursor: "pointer",
        textAlign: "left",
        fontFamily: "inherit",
        transition: "all 0.15s ease",
        "&:hover": {
          bgcolor: "var(--surface-muted)",
          borderColor: "var(--border)",
          "& .chevron-icon": {
            transform: "translateX(2px)",
            color: "#4F2DED",
          },
        },
        "&:focus-visible": {
          outline: "2px solid #4F2DED",
          outlineOffset: "1px",
        },
      }}
    >
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: 1.25,
          bgcolor: iconBg,
          color: iconColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          "& svg": {
            fontSize: 17,
          },
        }}
      >
        {icon}
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: 12.5,
            fontWeight: 600,
            color: "var(--text-primary)",
            lineHeight: 1.3,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            fontSize: 11,
            color: "var(--text-muted)",
            lineHeight: 1.3,
            mt: 0.2,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {subtitle}
        </Typography>
      </Box>

      <ChevronRightIcon
        className="chevron-icon"
        sx={{
          fontSize: 16,
          color: "var(--text-muted)",
          flexShrink: 0,
          transition: "transform 0.15s ease, color 0.15s ease",
        }}
      />
    </Box>
  );
}

export default function NotificationFilters({
  type,
  priority,
  status,
  recipient,
  setType,
  setPriority,
  setStatus,
  setRecipient,
  onClear,
}: Props) {
  const activeCount = [
    type !== "All Types",
    priority !== "All Priorities",
    status !== "All Status",
    recipient !== "All Recipients",
  ].filter(Boolean).length;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, width: "100%" }}>
      {/* FILTER NOTIFICATIONS CARD */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #E2E8F0",
          borderRadius: 2,
          p: 2,
          bgcolor: "var(--surface)",
          boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.02)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            mb: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <FilterListOutlinedIcon sx={{ fontSize: 18, color: "#4F2DED" }} />
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 700,
                color: "var(--text-primary)",
              }}
            >
              Filter Notifications
            </Typography>
          </Box>

          {activeCount > 0 && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              <Chip
                label={activeCount}
                size="small"
                sx={{
                  height: 20,
                  minWidth: 20,
                  fontSize: 11,
                  fontWeight: 700,
                  bgcolor: "#4F2DED",
                  color: "#FFFFFF",
                  "& .MuiChip-label": { px: 0.75 },
                }}
              />
              <Button
                size="small"
                onClick={onClear}
                sx={{
                  p: 0,
                  minWidth: 0,
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#EF4444",
                  textTransform: "none",
                  "&:hover": { bgcolor: "transparent", textDecoration: "underline" },
                }}
              >
                Reset
              </Button>
            </Box>
          )}
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.75, width: "100%" }}>
          <FilterSelect
            label="Type"
            value={type}
            options={data.filters.types}
            onChange={setType}
          />

          <FilterSelect
            label="Priority"
            value={priority}
            options={data.filters.priorities}
            onChange={setPriority}
          />

          <FilterSelect
            label="Status"
            value={status}
            options={data.filters.statuses}
            onChange={setStatus}
          />

          <FilterSelect
            label="Recipient"
            value={recipient}
            options={data.filters.recipients}
            onChange={setRecipient}
          />

          {/* DATE RANGE FILTER */}
          <Box sx={{ width: "100%" }}>
            <Typography
              sx={{
                mb: 0.75,
                fontSize: 11,
                fontWeight: 600,
                color: "var(--text-secondary)",
                letterSpacing: "0.03em",
                textTransform: "uppercase",
              }}
            >
              Date Range
            </Typography>

            <Button
              fullWidth
              variant="outlined"
              startIcon={
                <CalendarMonthOutlinedIcon
                  sx={{ fontSize: 16, color: "var(--text-muted)", flexShrink: 0 }}
                />
              }
              sx={{
                height: 38,
                px: 1.25,
                justifyContent: "flex-start",
                textTransform: "none",
                color: "var(--text-secondary)",
                borderColor: "var(--border)",
                bgcolor: "var(--surface-muted)",
                borderRadius: 1.5,
                "&:hover": {
                  borderColor: "var(--border)",
                  bgcolor: "var(--surface-muted)",
                },
              }}
            >
              <Typography
                component="span"
                sx={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  textAlign: "left",
                  width: "100%",
                }}
              >
                May 18, 2024 - May 24, 2024
              </Typography>
            </Button>
          </Box>

          {/* CLEAR FILTERS BUTTON */}
          <Button
            fullWidth
            variant="outlined"
            onClick={onClear}
            disabled={activeCount === 0}
            startIcon={<RestartAltIcon sx={{ fontSize: 16 }} />}
            sx={{
              height: 38,
              mt: 0.5,
              textTransform: "none",
              fontSize: 12.5,
              fontWeight: 600,
              borderRadius: 1.5,
              transition: "all 0.15s ease-in-out",
              ...(activeCount > 0
                ? {
                    color: "#EF4444",
                    borderColor: "#FCA5A5",
                    bgcolor: "#FEF2F2",
                    "&:hover": {
                      borderColor: "#EF4444",
                      bgcolor: "#FEE2E2",
                    },
                  }
                : {
                    color: "var(--text-muted)",
                    borderColor: "var(--border)",
                    bgcolor: "var(--surface-muted)",
                    cursor: "not-allowed",
                  }),
            }}
          >
            Clear Filters {activeCount > 0 ? `(${activeCount})` : ""}
          </Button>
        </Box>
      </Paper>

      {/* NOTIFICATION PREFERENCES CARD */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #E2E8F0",
          borderRadius: 2,
          p: 2,
          bgcolor: "var(--surface)",
          boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.02)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            width: "100%",
            mb: 1.5,
          }}
        >
          <TuneOutlinedIcon sx={{ fontSize: 18, color: "#4F2DED" }} />
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 700,
              color: "var(--text-primary)",
            }}
          >
            Notification Preferences
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, width: "100%" }}>
          <PreferenceItem
            icon={<EmailOutlinedIcon />}
            iconColor="#2563EB"
            iconBg="#EFF6FF"
            title="Email Preferences"
            subtitle="Alerts, digests & summaries"
          />

          <PreferenceItem
            icon={<NotificationsNoneOutlinedIcon />}
            iconColor="#7C3AED"
            iconBg="#F3EEFF"
            title="Push Preferences"
            subtitle="Instant browser & app alerts"
          />

          <PreferenceItem
            icon={<SmsOutlinedIcon />}
            iconColor="#059669"
            iconBg="#ECFDF5"
            title="SMS Preferences"
            subtitle="Critical alerts via text"
          />

          <PreferenceItem
            icon={<AccessTimeOutlinedIcon />}
            iconColor="#D97706"
            iconBg="#FFFBEB"
            title="Quiet Hours"
            subtitle="Pause alerts overnight"
          />
        </Box>
      </Paper>
    </Box>
  );
}
