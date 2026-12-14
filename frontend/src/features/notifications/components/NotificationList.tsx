"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  IconButton,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

import MoreVertIcon from "@mui/icons-material/MoreVert";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import type { SvgIconComponent } from "@mui/icons-material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutlineOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";

import { useTheme } from "@mui/material/styles";
import { NotificationItem } from "@/data/notifications";

interface Props {
  notifications: NotificationItem[];
  tab: string;
  unreadCount: number;
  onTabChange: (value: string) => void;
  onToggleRead: (id: number) => void;
}

const notificationIcons: Record<string, SvgIconComponent> = {
  trending: TrendingUpIcon,
  cart: ShoppingCartOutlinedIcon,
  user: PersonAddOutlinedIcon,
  report: AssessmentOutlinedIcon,
  warning: WarningAmberOutlinedIcon,
  email: MailOutlineIcon,
  tag: LocalOfferOutlinedIcon,
};

const iconColors: Record<string, { color: string; background: string; darkColor: string; darkBg: string }> = {
  trending: {
    color: "#16A34A",
    background: "#ECFDF3",
    darkColor: "#4ADE80",
    darkBg: "rgba(34, 197, 94, 0.15)",
  },
  cart: {
    color: "#F97316",
    background: "#FFF7ED",
    darkColor: "#FB923C",
    darkBg: "rgba(249, 115, 22, 0.15)",
  },
  user: {
    color: "#5B21FF",
    background: "#F3EEFF",
    darkColor: "#A78BFA",
    darkBg: "rgba(91, 33, 255, 0.15)",
  },
  report: {
    color: "#2563EB",
    background: "#EFF6FF",
    darkColor: "#60A5FA",
    darkBg: "rgba(37, 99, 235, 0.15)",
  },
  warning: {
    color: "#EC4899",
    background: "#FDF2F8",
    darkColor: "#F472B6",
    darkBg: "rgba(236, 72, 153, 0.15)",
  },
  email: {
    color: "#2563EB",
    background: "#EFF6FF",
    darkColor: "#60A5FA",
    darkBg: "rgba(37, 99, 235, 0.15)",
  },
  tag: {
    color: "#F97316",
    background: "#FFF7ED",
    darkColor: "#FB923C",
    darkBg: "rgba(249, 115, 22, 0.15)",
  },
};

const typeColors: Record<
  string,
  { color: string; background: string; darkColor: string; darkBg: string }
> = {
  "System Alert": {
    color: "#15803D",
    background: "#DCFCE7",
    darkColor: "#4ADE80",
    darkBg: "rgba(34, 197, 94, 0.15)",
  },
  Order: {
    color: "#2563EB",
    background: "#DBEAFE",
    darkColor: "#60A5FA",
    darkBg: "rgba(37, 99, 235, 0.15)",
  },
  User: {
    color: "#4F46E5",
    background: "#EDE9FE",
    darkColor: "#A78BFA",
    darkBg: "rgba(79, 70, 229, 0.15)",
  },
  Report: {
    color: "#2563EB",
    background: "#DBEAFE",
    darkColor: "#60A5FA",
    darkBg: "rgba(37, 99, 235, 0.15)",
  },
  Support: {
    color: "#4F46E5",
    background: "#EDE9FE",
    darkColor: "#A78BFA",
    darkBg: "rgba(79, 70, 229, 0.15)",
  },
  Product: {
    color: "#EA580C",
    background: "#FFEDD5",
    darkColor: "#FB923C",
    darkBg: "rgba(234, 88, 12, 0.15)",
  },
};

const priorityColors: Record<
  string,
  { color: string; background: string; darkColor: string; darkBg: string }
> = {
  High: {
    color: "#DC2626",
    background: "#FEE2E2",
    darkColor: "#F87171",
    darkBg: "rgba(220, 38, 38, 0.15)",
  },
  Medium: {
    color: "#CA8A04",
    background: "#FEF9C3",
    darkColor: "#FBBF24",
    darkBg: "rgba(202, 138, 4, 0.15)",
  },
  Low: {
    color: "#15803D",
    background: "#DCFCE7",
    darkColor: "#4ADE80",
    darkBg: "rgba(21, 128, 61, 0.15)",
  },
};

const tabs = ["All", "Unread", "Email", "Push", "SMS", "System Alerts"];
const ROWS_PER_PAGE = 7;
const GRID_COLUMNS =
  "36px minmax(220px, 2.4fr) 100px 80px 120px 100px 90px 40px";

export default function NotificationList({
  notifications,
  tab,
  unreadCount,
  onTabChange,
  onToggleRead,
}: Props) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const pageCount = Math.max(1, Math.ceil(notifications.length / ROWS_PER_PAGE));
  const safePage = Math.min(page, pageCount - 1);
  const pageNotifications = notifications.slice(
    safePage * ROWS_PER_PAGE,
    (safePage + 1) * ROWS_PER_PAGE
  );
  const pageAllSelected =
    pageNotifications.length > 0 &&
    pageNotifications.every((notification) => selected.has(notification.id));
  const pageIndeterminate =
    !pageAllSelected &&
    pageNotifications.some((notification) => selected.has(notification.id));

  const toggleAll = () => {
    setSelected((current) => {
      const next = new Set(current);
      if (pageAllSelected) {
        pageNotifications.forEach((notification) => next.delete(notification.id));
      } else {
        pageNotifications.forEach((notification) => next.add(notification.id));
      }
      return next;
    });
  };

  const toggleSelected = (id: number) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        overflow: "hidden",
        backgroundColor: "background.paper",
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{
          px: 2,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Tabs
          value={tab}
          onChange={(_, value) => {
            onTabChange(value);
            setPage(0);
          }}
          variant="scrollable"
          scrollButtons={false}
          sx={{
            minHeight: 48,
            "& .MuiTab-root": {
              minHeight: 48,
              minWidth: "auto",
              px: { xs: 1, sm: 1.5 },
              fontSize: 12,
              textTransform: "none",
              color: "text.secondary",
            },
            "& .Mui-selected": {
              color: isDark ? "#818CF8" : "#4338CA",
            },
            "& .MuiTabs-indicator": {
              backgroundColor: isDark ? "#818CF8" : "#4F46E5",
            },
          }}
        >
          {tabs.map((item) => (
            <Tab
              key={item}
              label={item === "Unread" ? `Unread (${unreadCount})` : item}
              value={item}
            />
          ))}
        </Tabs>

        <IconButton size="small" aria-label="More notification actions">
          <MoreVertIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Stack>

      <Box sx={{ overflowX: "auto" }}>
        <Box sx={{ minWidth: 818 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: GRID_COLUMNS,
              alignItems: "center",
              px: 2,
              py: 1.5,
              borderBottom: "1px solid",
              borderColor: "divider",
              backgroundColor: isDark ? "#131B2E" : "#FCFDFE",
            }}
          >
            <Checkbox
              size="small"
              checked={pageAllSelected}
              indeterminate={pageIndeterminate}
              onChange={toggleAll}
            />
            {[
              "Notification",
              "Type",
              "Priority",
              "Recipient",
              "Time",
              "Status",
              "Actions",
            ].map((heading) => (
              <Typography
                key={heading}
                sx={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "text.secondary",
                }}
              >
                {heading}
              </Typography>
            ))}
          </Box>

          {pageNotifications.map((notification) => {
            const Icon = notificationIcons[notification.icon];
            const iconStyle = iconColors[notification.icon];
            const typeStyle = typeColors[notification.type];
            const priorityStyle = priorityColors[notification.priority];

            return (
              <Box
                key={notification.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns: GRID_COLUMNS,
                  alignItems: "center",
                  minHeight: 72,
                  px: 2,
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
                  transition: "background-color 0.15s ease",
                  "&:hover": {
                    backgroundColor: isDark ? "#131B2E" : "#FAFBFF",
                  },
                }}
              >
                <Checkbox
                  size="small"
                  checked={selected.has(notification.id)}
                  onChange={() => toggleSelected(notification.id)}
                />

                <Stack
                  direction="row"
                  alignItems="center"
                  gap={1.25}
                  pr={2}
                  sx={{ minWidth: 0 }}
                >
                  <Box
                    sx={{
                      flexShrink: 0,
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      backgroundColor: isDark ? iconStyle.darkBg : iconStyle.background,
                      color: isDark ? iconStyle.darkColor : iconStyle.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon sx={{ fontSize: 19 }} />
                  </Box>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: "text.primary",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {notification.title}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 0.35,
                        fontSize: 11,
                        color: "text.secondary",
                        lineHeight: 1.4,
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitBoxOrient: "vertical",
                        WebkitLineClamp: 2,
                      }}
                    >
                      {notification.description}
                    </Typography>
                  </Box>
                </Stack>

                <Box>
                  <Chip
                    label={notification.type}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: 10,
                      fontWeight: 500,
                      color: isDark ? typeStyle.darkColor : typeStyle.color,
                      backgroundColor: isDark ? typeStyle.darkBg : typeStyle.background,
                      borderRadius: 1,
                    }}
                  />
                </Box>

                <Box>
                  <Chip
                    label={notification.priority}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: 10,
                      fontWeight: 500,
                      color: isDark ? priorityStyle.darkColor : priorityStyle.color,
                      backgroundColor: isDark ? priorityStyle.darkBg : priorityStyle.background,
                      borderRadius: 1,
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: 11,
                    color: "text.secondary",
                  }}
                >
                  {notification.recipient}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 11,
                    color: "text.secondary",
                  }}
                >
                  {notification.time}
                </Typography>

                <Box>
                  <Stack
                    direction="row"
                    alignItems="center"
                    gap={0.6}
                    sx={{ cursor: "pointer" }}
                    onClick={() => onToggleRead(notification.id)}
                  >
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        backgroundColor:
                          notification.status === "Unread"
                            ? (isDark ? "#818CF8" : "#4F46E5")
                            : (isDark ? "#475569" : "#94A3B8"),
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: 11,
                        color:
                          notification.status === "Unread"
                            ? (isDark ? "#818CF8" : "#4338CA")
                            : "text.secondary",
                      }}
                    >
                      {notification.status}
                    </Typography>
                  </Stack>
                </Box>

                <IconButton size="small">
                  <MoreVertIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "minmax(0, 1fr) auto" },
          alignItems: "center",
          gap: 1.5,
          width: "100%",
          boxSizing: "border-box",
          px: 2,
          py: 1.25,
          borderTop: "1px solid",
          borderColor: "divider",
          backgroundColor: isDark ? "#0A0F1D" : "transparent",
        }}
      >
        <Typography
          sx={{
            fontSize: 12,
            color: "text.secondary",
            minWidth: 0,
          }}
        >
          Showing{" "}
          {notifications.length === 0 ? 0 : safePage * ROWS_PER_PAGE + 1} to{" "}
          {Math.min((safePage + 1) * ROWS_PER_PAGE, notifications.length)} of{" "}
          {notifications.length} notifications
        </Typography>

        <Stack
          direction="row"
          alignItems="center"
          justifyContent={{ xs: "flex-start", sm: "flex-end" }}
          gap={0.5}
          sx={{ minWidth: 0, flexWrap: "wrap" }}
        >
          <IconButton
            size="small"
            disabled={safePage === 0}
            onClick={() => setPage((current) => Math.max(current - 1, 0))}
            aria-label="Previous notifications page"
            sx={{
              width: 34,
              height: 34,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1,
            }}
          >
            <KeyboardArrowLeftIcon sx={{ fontSize: 16 }} />
          </IconButton>
          {Array.from({ length: pageCount }, (_, index) => (
            <Button
              key={index}
              size="small"
              variant={safePage === index ? "contained" : "outlined"}
              onClick={() => setPage(index)}
              aria-current={safePage === index ? "page" : undefined}
              sx={{
                minWidth: 34,
                width: 34,
                height: 34,
                px: 0.5,
                fontSize: 11,
                boxShadow: "none",
                borderRadius: 1,
                ...(safePage === index
                  ? { bgcolor: isDark ? "#6366F1" : "#4F46E5", "&:hover": { bgcolor: isDark ? "#4F46E5" : "#4338CA" } }
                  : { borderColor: "divider", color: "text.secondary" }),
              }}
            >
              {index + 1}
            </Button>
          ))}
          <IconButton
            size="small"
            disabled={safePage >= pageCount - 1}
            onClick={() =>
              setPage((current) => Math.min(current + 1, pageCount - 1))
            }
            aria-label="Next notifications page"
            sx={{
              width: 34,
              height: 34,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1,
            }}
          >
            <KeyboardArrowRightIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Stack>
      </Box>
    </Paper>
  );
}
