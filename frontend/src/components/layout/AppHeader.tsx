"use client";

import {
  SearchOutlined,
  NotificationsNoneOutlined,
  DarkModeOutlined,
  LightModeOutlined,
  FullscreenOutlined,
  LogoutOutlined,
  MenuOutlined,
} from "@mui/icons-material";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  IconButton,
  InputBase,
  Menu,
  MenuItem,
  Snackbar,
  Toolbar,
  Tooltip,
  Typography,
  Alert,
} from "@mui/material";
import { useThemeContext } from "@/context/ThemeContext";
import { getApiErrorMessage, useLogoutMutation } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface AppHeaderProps {
  onMenuClick: () => void;
}

export default function AppHeader({ onMenuClick }: AppHeaderProps) {
  const router = useRouter();
  const [profileAnchor, setProfileAnchor] = useState<HTMLElement | null>(null);
  const [logoutError, setLogoutError] = useState("");
  const [logout] = useLogoutMutation();
  const { resolvedMode, toggleTheme } = useThemeContext();
  const isDark = resolvedMode === "dark";

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      router.replace("/login");
    } catch (error) {
      setLogoutError(getApiErrorMessage(error, "Unable to sign out."));
    } finally {
      setProfileAnchor(null);
    }
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: isDark ? "#0A0F1D" : "#FFFFFF",
        color: isDark ? "#F8FAFC" : "#101828",
        borderBottom: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
        flexShrink: 0,
        transition: "background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "72px !important",
          px: {
            xs: 2,
            md: 3,
          },
          gap: { xs: 0.75, sm: 2 },
        }}
      >
        <IconButton
          aria-label="Open navigation"
          onClick={onMenuClick}
          sx={{
            display: { xs: "inline-flex", md: "none" },
            color: isDark ? "#CBD5E1" : "#475569",
          }}
        >
          <MenuOutlined />
        </IconButton>

        {/* SEARCH BAR */}
        <Box
          sx={{
            width: { xs: "auto", sm: 440 },
            flex: { xs: 1, sm: "0 1 440px" },
            minWidth: 0,
            maxWidth: "100%",
            height: 40,
            border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
            backgroundColor: isDark ? "#111827" : "#F8FAFC",
            borderRadius: 1.5,
            display: "flex",
            alignItems: "center",
            px: 1.5,
            transition: "all 0.15s ease",
            "&:focus-within": {
              borderColor: "#4F2DED",
              boxShadow: isDark
                ? "0 0 0 2px rgba(79, 45, 237, 0.3)"
                : "0 0 0 2px rgba(79, 45, 237, 0.1)",
            },
          }}
        >
          <SearchOutlined
            sx={{
              color: isDark ? "#94A3B8" : "#64748B",
              fontSize: 20,
            }}
          />

          <InputBase
            placeholder="Search analytics, users, orders..."
            sx={{
              ml: 1,
              flex: 1,
              fontSize: 13,
              color: isDark ? "#F8FAFC" : "#0F172A",
              "& input::placeholder": {
                color: isDark ? "#64748B" : "#94A3B8",
                opacity: 1,
              },
            }}
          />

          <Typography
            sx={{
              fontSize: 11,
              color: isDark ? "#64748B" : "#94A3B8",
              display: { xs: "none", sm: "block" },
              border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
              px: 0.75,
              py: 0.2,
              borderRadius: 1,
              bgcolor: isDark ? "#0F172A" : "#FFFFFF",
            }}
          >
            ⌘K
          </Typography>
        </Box>

        <Box sx={{ flex: 1 }} />

        {/* NOTIFICATIONS */}
        <Tooltip title="Notifications">
          <IconButton
            aria-label="Notifications"
            sx={{ color: isDark ? "#CBD5E1" : "#475569" }}
          >
            <Badge badgeContent={3} color="error">
              <NotificationsNoneOutlined />
            </Badge>
          </IconButton>
        </Tooltip>

        {/* FULLSCREEN */}
        <Tooltip title="Toggle Fullscreen">
          <IconButton
            aria-label="Enter fullscreen"
            onClick={handleToggleFullscreen}
            sx={{
              display: { xs: "none", sm: "inline-flex" },
              color: isDark ? "#CBD5E1" : "#475569",
            }}
          >
            <FullscreenOutlined />
          </IconButton>
        </Tooltip>

        {/* THEME TOGGLE BUTTON */}
        <Tooltip title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}>
          <IconButton
            aria-label="Toggle color theme"
            onClick={toggleTheme}
            sx={{
              color: isDark ? "#FBBF24" : "#475569",
              transition: "transform 0.2s ease",
              "&:hover": {
                transform: "rotate(15deg)",
              },
            }}
          >
            {isDark ? <LightModeOutlined /> : <DarkModeOutlined />}
          </IconButton>
        </Tooltip>

        {/* AVATAR */}
        <IconButton
          aria-label="Open account menu"
          onClick={(event) => setProfileAnchor(event.currentTarget)}
          sx={{ p: 0.25 }}
        >
          <Avatar
            sx={{
              width: 36,
              height: 36,
              fontSize: 13,
              bgcolor: "#4F2DED",
              fontWeight: 700,
            }}
          >
            JD
          </Avatar>
        </IconButton>
        <Menu
          anchorEl={profileAnchor}
          open={Boolean(profileAnchor)}
          onClose={() => setProfileAnchor(null)}
        >
          <MenuItem onClick={handleLogout}>
            <LogoutOutlined sx={{ fontSize: 18, mr: 1 }} />
            Sign out
          </MenuItem>
        </Menu>
        <Snackbar
          open={Boolean(logoutError)}
          autoHideDuration={6000}
          onClose={() => setLogoutError("")}
        >
          <Alert
            severity="error"
            onClose={() => setLogoutError("")}
            sx={{ width: "100%" }}
          >
            {logoutError}
          </Alert>
        </Snackbar>
      </Toolbar>
    </AppBar>
  );
}
