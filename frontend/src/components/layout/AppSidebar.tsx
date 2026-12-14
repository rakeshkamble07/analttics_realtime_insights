"use client";

import {
  BarChartOutlined,
  DashboardOutlined,
  GroupOutlined,
  ShoppingCartOutlined,
  Inventory2Outlined,
  DescriptionOutlined,
  NotificationsNoneOutlined,
  SettingsOutlined,
} from "@mui/icons-material";
import {
  Box,
  Badge,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Avatar,
  Divider,
} from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import { useThemeContext } from "@/context/ThemeContext";

const menuItems = [
  {
    label: "Dashboard",
    icon: DashboardOutlined,
    path: "/dashboard",
  },
  {
    label: "Analytics",
    icon: BarChartOutlined,
    path: "/analytics",
  },
  {
    label: "Users",
    icon: GroupOutlined,
    path: "/users",
  },
  {
    label: "Orders",
    icon: ShoppingCartOutlined,
    path: "/orders",
  },
  {
    label: "Products",
    icon: Inventory2Outlined,
    path: "/products",
  },
  {
    label: "Reports",
    icon: DescriptionOutlined,
    path: "/reports",
  },
  {
    label: "Notifications",
    icon: NotificationsNoneOutlined,
    path: "/notifications",
    badge: 3,
  },
  {
    label: "Settings",
    icon: SettingsOutlined,
    path: "/settings",
  },
];

interface AppSidebarProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

export default function AppSidebar({ mobile = false, onNavigate }: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedMode } = useThemeContext();
  const isDark = resolvedMode === "dark";

  return (
    <Box
      sx={{
        width: mobile ? 280 : 252,
        flexShrink: 0,
        height: "100vh",
        overflowY: "auto",
        overflowX: "hidden",
        backgroundColor: isDark ? "#0A0F1D" : "#FFFFFF",
        color: isDark ? "#F8FAFC" : "#0F172A",
        borderRight: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
        display: mobile ? "flex" : { xs: "none", md: "flex" },
        flexDirection: "column",
        transition: "background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease",
        "&::-webkit-scrollbar": {
          width: 5,
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: isDark ? "rgba(255, 255, 255, 0.15)" : "#E2E8F0",
          borderRadius: 3,
          "&:hover": {
            backgroundColor: isDark ? "rgba(255, 255, 255, 0.25)" : "#CBD5E1",
          },
        },
      }}
    >
      {/* LOGO */}
      <Box
        sx={{
          height: 72,
          display: "flex",
          alignItems: "center",
          px: 3,
          borderBottom: isDark ? "1px solid #1E293B" : "1px solid #F1F5F9",
        }}
      >
        <BarChartOutlined
          sx={{
            color: isDark ? "#6E52F0" : "#4F2DED",
            fontSize: 30,
            mr: 1.25,
          }}
        />

        <Typography
          sx={{
            fontSize: 19,
            fontWeight: 700,
            color: isDark ? "#FFFFFF" : "#0F172A",
            letterSpacing: "-0.01em",
          }}
        >
          Analytics
        </Typography>
      </Box>

      {/* NAVIGATION ITEMS */}
      <List
        sx={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          px: 2,
          pt: 2,
          pb: 1,
          "&::-webkit-scrollbar": {
            width: 4,
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0",
            borderRadius: 2,
          },
        }}
      >
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.path;

          return (
            <ListItemButton
              key={item.label}
              onClick={() => {
                router.push(item.path);
                onNavigate?.();
              }}
              sx={{
                minHeight: 42,
                mb: 0.6,
                borderRadius: "8px",
                transition: "all 0.15s ease",
                ...(active
                  ? {
                      color: isDark ? "#FFFFFF" : "#4F2DED",
                      backgroundColor: isDark ? "#4F2DED" : "#EEF2FF",
                      fontWeight: 600,
                    }
                  : {
                      color: isDark ? "#94A3B8" : "#475569",
                      backgroundColor: "transparent",
                      "&:hover": {
                        backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#F8FAFC",
                        color: isDark ? "#FFFFFF" : "#0F172A",
                      },
                    }),
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 36,
                  color: active
                    ? isDark
                      ? "#FFFFFF"
                      : "#4F2DED"
                    : isDark
                    ? "#64748B"
                    : "#64748B",
                }}
              >
                <Icon fontSize="small" />
              </ListItemIcon>

              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: 13.5,
                      fontWeight: active ? 600 : 500,
                    },
                  },
                }}
              />

              {item.badge && (
                <Badge
                  badgeContent={item.badge}
                  sx={{
                    "& .MuiBadge-badge": {
                      position: "static",
                      transform: "none",
                      bgcolor: active
                        ? isDark
                          ? "#FFFFFF"
                          : "#4F2DED"
                        : "#4F2DED",
                      color: active && isDark ? "#4F2DED" : "#FFFFFF",
                      fontSize: 11,
                      fontWeight: 700,
                      height: 18,
                      minWidth: 18,
                    },
                  }}
                />
              )}
            </ListItemButton>
          );
        })}
      </List>

      {/* PINNED BOTTOM SECTION */}
      <Box sx={{ flexShrink: 0, mt: "auto" }}>
        {/* Quick Stats Card */}
        <Box
          sx={{
            mx: 2,
            mb: 1.5,
            p: 1.5,
            borderRadius: 2,
            backgroundColor: isDark ? "rgba(255,255,255,0.03)" : "#F8FAFC",
            border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1,
            }}
          >
            <Typography
              sx={{
                fontSize: 11.5,
                fontWeight: 600,
                color: isDark ? "#CBD5E1" : "#1E293B",
              }}
            >
              Quick Stats
            </Typography>

            <Typography
              sx={{
                fontSize: 10,
                color: "#10B981",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: 0.5,
              }}
            >
              <Box
                component="span"
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  bgcolor: "#10B981",
                }}
              />
              Live
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 1,
              textAlign: "center",
            }}
          >
            <Box>
              <Typography fontSize={10} color={isDark ? "#94A3B8" : "#64748B"}>
                Users
              </Typography>
              <Typography
                fontSize={12}
                fontWeight={700}
                color={isDark ? "#FFFFFF" : "#0F172A"}
              >
                1,245
              </Typography>
            </Box>

            <Box>
              <Typography fontSize={10} color={isDark ? "#94A3B8" : "#64748B"}>
                Orders
              </Typography>
              <Typography
                fontSize={12}
                fontWeight={700}
                color={isDark ? "#FFFFFF" : "#0F172A"}
              >
                842
              </Typography>
            </Box>

            <Box>
              <Typography fontSize={10} color={isDark ? "#94A3B8" : "#64748B"}>
                Revenue
              </Typography>
              <Typography
                fontSize={12}
                fontWeight={700}
                color={isDark ? "#FFFFFF" : "#0F172A"}
              >
                ₹3.4L
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ borderColor: isDark ? "#1E293B" : "#F1F5F9" }} />

        {/* User Profile Footer */}
        <Box
          sx={{
            p: 1.75,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Avatar
            sx={{
              width: 36,
              height: 36,
              bgcolor: "#4F2DED",
              fontSize: 13.5,
              fontWeight: 700,
            }}
          >
            JD
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              fontSize={13}
              fontWeight={600}
              color={isDark ? "#F8FAFC" : "#0F172A"}
              sx={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              John Doe
            </Typography>

            <Typography fontSize={11} color={isDark ? "#94A3B8" : "#64748B"}>
              Analytics Lead (Admin)
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
