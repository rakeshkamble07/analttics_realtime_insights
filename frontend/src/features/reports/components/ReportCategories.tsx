"use client";

import React from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";

import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

import { reportCategories } from "@/data/reportsData";

const categoryConfig: Record<string, any> = {
  sales: {
    icon: <DescriptionOutlinedIcon />,
    color: "#3975ff",
    bg: "#edf3ff",
  },
  user: {
    icon: <PersonOutlineOutlinedIcon />,
    color: "#22a06b",
    bg: "#e9f8f0",
  },
  financial: {
    icon: <AccountBalanceOutlinedIcon />,
    color: "#16a34a",
    bg: "#e8f8ed",
  },
  product: {
    icon: <Inventory2OutlinedIcon />,
    color: "#ff9418",
    bg: "#fff1df",
  },
  other: {
    icon: <AccessTimeOutlinedIcon />,
    color: "#7351df",
    bg: "#efecff",
  },
};

export default function ReportCategories() {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #e7e9ef",
        borderRadius: "10px",
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Typography
          sx={{
            fontSize: 14,
            fontWeight: 700,
            color: "var(--text-primary)",
            mb: 2,
          }}
        >
          Report Categories
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          {reportCategories.map((category) => {
            const config = categoryConfig[category.icon];

            return (
              <Box
                key={category.name}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                  px: 1,
                  py: 0.8,
                  borderRadius: "9px",
                  backgroundColor: "var(--surface-muted)",
                  border: "1px solid #edf0f5",
                  minWidth: "calc(50% - 4px)",
                  flex: 1,
                }}
              >
                <Box
                  sx={{
                    width: 27,
                    height: 27,
                    borderRadius: "7px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: config.bg,
                    color: config.color,
                    flexShrink: 0,
                    "& svg": {
                      fontSize: 15,
                    },
                  }}
                >
                  {config.icon}
                </Box>

                <Typography
                  sx={{
                    fontSize: 9.5,
                    color: "var(--text-secondary)",
                    flex: 1,
                  }}
                >
                  {category.name}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 10,
                    fontWeight: 600,
                    color: "var(--text-muted)",
                  }}
                >
                  {category.count}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
}
