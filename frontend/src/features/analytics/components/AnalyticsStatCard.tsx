"use client";

import { Box, Card, Typography } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";

interface AnalyticsStatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  icon: React.ReactNode;
  iconBackground: string;
  iconColor?: string;
}

export default function AnalyticsStatCard({
  title,
  value,
  change,
  changeType,
  icon,
  iconBackground,
  iconColor,
}: AnalyticsStatCardProps) {
  const isPositive = changeType === "positive";

  return (
    <Card
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        boxShadow: "none",
        height: "100%",
      }}
    >
      <Box sx={{ p: 2 }}>
        {/* Icon */}
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 1.5,
            backgroundColor: iconBackground,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            "& svg": {
              fontSize: 22,
              color: iconColor ?? "primary.main",
            },
          }}
        >
          {icon}
        </Box>

        <Typography
          sx={{
            mt: 1.5,
            fontSize: 13,
            color: "text.secondary",
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            mt: 0.3,
            fontSize: 21,
            fontWeight: 700,
          }}
        >
          {value}
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            mt: 0.5,
          }}
        >
          {isPositive ? (
            <TrendingUpIcon
              sx={{
                fontSize: 14,
                color: "success.main",
              }}
            />
          ) : (
            <TrendingDownIcon
              sx={{
                fontSize: 14,
                color: "error.main",
              }}
            />
          )}

          <Typography
            fontSize={11}
            fontWeight={600}
            color={isPositive ? "success.main" : "error.main"}
          >
            {change}
          </Typography>

          <Typography fontSize={11} color="text.secondary">
            vs last week
          </Typography>
        </Box>
      </Box>
    </Card>
  );
}
