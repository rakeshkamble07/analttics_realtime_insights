"use client";

import { Box, Button, Typography, Paper } from "@mui/material";
import { SentimentDissatisfiedOutlined, HomeOutlined } from "@mui/icons-material";
import Link from "next/link";

export default function NotFound() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "background.default",
        p: 3,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          maxWidth: 480,
          width: "100%",
          p: { xs: 4, sm: 6 },
          textAlign: "center",
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          backgroundColor: "background.paper",
        }}
      >
        <Box
          sx={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            backgroundColor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(99, 102, 241, 0.2)"
                : "rgba(79, 45, 237, 0.08)",
            color: (theme) =>
              theme.palette.mode === "dark" ? "#A5B4FC" : "#4F2DED",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px auto",
          }}
        >
          <SentimentDissatisfiedOutlined sx={{ fontSize: 40 }} />
        </Box>

        <Typography
          sx={{
            fontSize: 48,
            fontWeight: 800,
            color: "text.primary",
            lineHeight: 1,
            mb: 1,
          }}
        >
          404
        </Typography>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "text.primary",
            mb: 1,
          }}
        >
          Page Not Found
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
            fontSize: 15,
            lineHeight: 1.6,
            mb: 4,
          }}
        >
          The page you are looking for doesn&apos;t exist or has been moved.
        </Typography>

        <Button
          component={Link}
          href="/dashboard"
          variant="contained"
          startIcon={<HomeOutlined />}
          sx={{
            backgroundColor: "#4F2DED",
            textTransform: "none",
            fontWeight: 600,
            px: 3.5,
            py: 1.2,
            borderRadius: 2,
            fontSize: 15,
            boxShadow: "0 8px 20px rgba(79, 45, 237, 0.20)",
            "&:hover": {
              backgroundColor: "#3c21c7",
            },
          }}
        >
          Back to Dashboard
        </Button>
      </Paper>
    </Box>
  );
}
