"use client";

import { useState } from "react";
import { Box, Drawer } from "@mui/material";

import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";
import { useThemeContext } from "@/context/ThemeContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const { resolvedMode } = useThemeContext();
  const isDark = resolvedMode === "dark";

  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        backgroundColor: isDark ? "#080C15" : "#F8FAFC",
        color: isDark ? "#F8FAFC" : "#0F172A",
        transition: "background-color 0.2s ease, color 0.2s ease",
      }}
    >
      {/* Pinned Left Sidebar */}
      <AppSidebar />

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileNavigationOpen}
        onClose={() => setMobileNavigationOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              backgroundColor: isDark ? "#0A0F1D" : "#FFFFFF",
              borderRight: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
            },
          },
        }}
      >
        <AppSidebar mobile onNavigate={() => setMobileNavigationOpen(false)} />
      </Drawer>

      {/* Right Column: Pinned Header + Scrollable Main Content */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <AppHeader onMenuClick={() => setMobileNavigationOpen(true)} />

        <Box
          component="main"
          sx={{
            flex: 1,
            minHeight: 0,
            p: {
              xs: 2,
              md: 3,
            },
            overflowY: "auto",
            overflowX: "hidden",
            "&::-webkit-scrollbar": {
              width: 8,
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: "transparent",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: isDark ? "#1E293B" : "#CBD5E1",
              borderRadius: 4,
              "&:hover": {
                backgroundColor: isDark ? "#334155" : "#94A3B8",
              },
            },
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
