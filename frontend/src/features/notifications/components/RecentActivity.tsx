"use client";

import React from "react";
import {
  Box,
  Button,
  Paper,
  Typography,
} from "@mui/material";

import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

interface Activity {
  id: number;
  text: string;
  time: string;
  type: string;
}

interface Props {
  activities: Activity[];
}

export default function RecentActivity({
  activities,
}: Props) {
  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        boxSizing: "border-box",
        border: "1px solid #E2E8F0",
        borderRadius: 2,
        p: 2,
        backgroundColor: "var(--surface)",
        boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.02)",
      }}
    >
      {/* HEADER: Guaranteed width 100% and flex space-between to prevent title & button collapsing */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          mb: 1.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <HistoryOutlinedIcon sx={{ fontSize: 18, color: "#4F2DED" }} />
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 700,
              color: "var(--text-primary)",
            }}
          >
            Recent Activity
          </Typography>
        </Box>

        <Button
          size="small"
          variant="text"
          sx={{
            fontSize: 12,
            fontWeight: 600,
            color: "#4F2DED",
            textTransform: "none",
            minWidth: 0,
            p: "2px 6px",
            borderRadius: 1,
            "&:hover": {
              bgcolor: "var(--accent-surface)",
              color: "#4338CA",
            },
          }}
        >
          View All
        </Button>
      </Box>

      {/* ACTIVITIES LIST */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1, width: "100%" }}>
        {activities.map((activity) => {
          const isSuccess = activity.type === "success";

          return (
            <Box
              key={activity.id}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1.25,
                width: "100%",
                p: 0.85,
                borderRadius: 1.5,
                transition: "background-color 0.15s ease",
                "&:hover": {
                  bgcolor: "var(--surface-muted)",
                },
              }}
            >
              {/* Activity Status Indicator Dot with subtle pulse ring */}
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  mt: 0.6,
                  flexShrink: 0,
                  borderRadius: "50%",
                  bgcolor: isSuccess ? "#16A34A" : "#2563EB",
                  boxShadow: isSuccess
                    ? "0 0 0 3px rgba(22, 163, 74, 0.15)"
                    : "0 0 0 3px rgba(37, 99, 235, 0.15)",
                }}
              />

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: "var(--text-primary)",
                    lineHeight: 1.4,
                    wordBreak: "break-word",
                  }}
                >
                  {activity.text}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    mt: 0.35,
                  }}
                >
                  <AccessTimeOutlinedIcon
                    sx={{ fontSize: 12, color: "var(--text-muted)" }}
                  />
                  <Typography
                    sx={{
                      fontSize: 11,
                      color: "var(--text-muted)",
                      fontWeight: 400,
                    }}
                  >
                    {activity.time}
                  </Typography>
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
}