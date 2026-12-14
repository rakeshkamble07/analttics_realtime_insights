"use client";

import React from "react";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";

import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";

import { scheduledReports } from "@/data/reportsData";

export default function ScheduledReports() {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #e7e9ef",
        borderRadius: "10px",
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 700,
              color: "var(--text-primary)",
            }}
          >
            Scheduled Reports
          </Typography>

          <Button
            size="small"
            variant="outlined"
            sx={{
              minWidth: 0,
              px: 1.5,
              py: 0.5,
              fontSize: 10,
              textTransform: "none",
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
          >
            View All
          </Button>
        </Box>

        {scheduledReports.map((report) => (
          <Box
            key={report.id}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.2,
              mb: 1.8,
              "&:last-child": {
                mb: 0,
              },
            }}
          >
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: "9px",
                backgroundColor: "var(--accent-surface)",
                color: "#6246e8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <CalendarMonthOutlinedIcon sx={{ fontSize: 17 }} />
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 10.5,
                  fontWeight: 600,
                  color: "var(--text-primary)",
                }}
              >
                {report.name}
              </Typography>

              <Typography
                sx={{
                  fontSize: 9,
                  color: "var(--text-muted)",
                  mt: 0.2,
                }}
              >
                {report.frequency}
              </Typography>
            </Box>

            <Box sx={{ textAlign: "right" }}>
              <Typography
                sx={{
                  fontSize: 8.5,
                  color: "var(--text-muted)",
                }}
              >
                Next run
              </Typography>

              <Typography
                sx={{
                  fontSize: 9,
                  color: "var(--text-secondary)",
                  mt: 0.2,
                  whiteSpace: "nowrap",
                }}
              >
                {report.nextRun}
              </Typography>
            </Box>
          </Box>
        ))}
      </CardContent>
    </Card>
  );
}
