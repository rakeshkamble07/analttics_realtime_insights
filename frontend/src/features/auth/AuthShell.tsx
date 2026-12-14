"use client";

import { Box } from "@mui/material";

interface AuthShellProps {
  leftPanel: React.ReactNode;
  children: React.ReactNode;
}

export default function AuthShell({ leftPanel, children }: AuthShellProps) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        backgroundColor: "var(--surface)",
      }}
    >
      {/* Left */}
      <Box
        sx={{
          width: {
            xs: 0,
            md: "50%",
          },
          display: {
            xs: "none",
            md: "block",
          },
        }}
      >
        {leftPanel}
      </Box>

      {/* Right */}
      <Box
        sx={{
          width: {
            xs: "100%",
            md: "50%",
          },
          minHeight: "100vh",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
