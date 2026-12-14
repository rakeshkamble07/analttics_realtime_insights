"use client";

import { Box, Card, MenuItem, Select, Typography, SxProps, Theme } from "@mui/material";

interface Props {
  title: string;
  children: React.ReactNode;
  filter?: string;
  sx?: SxProps<Theme>;
}

export default function ChartCard({
  title,
  children,
  filter = "This Week",
  sx = {},
}: Props) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        minHeight: 272,
        p: 2,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        ...((sx as object) || {}),
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1,
        }}
      >
        <Typography
          sx={{
            fontSize: 15,
            fontWeight: 700,
            color: "text.primary",
          }}
        >
          {title}
        </Typography>

        <Select
          size="small"
          value={filter}
          sx={{
            minWidth: 90,
            height: 28,
            fontSize: 11,
            borderRadius: 1,

            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "divider",
            },

            "& .MuiSelect-select": {
              py: 0.5,
              px: 1,
            },
          }}
        >
          <MenuItem value="This Week">This Week</MenuItem>

          <MenuItem value="This Month">This Month</MenuItem>

          <MenuItem value="This Year">This Year</MenuItem>
        </Select>
      </Box>

      {children}
    </Card>
  );
}
