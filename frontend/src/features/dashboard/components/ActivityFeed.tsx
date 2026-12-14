"use client";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Typography,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import MonetizationOnOutlinedIcon from "@mui/icons-material/MonetizationOnOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";

type Activity = {
  id: number;
  title: string;
  description: string;
  time: string;
  icon: React.ReactNode;
  background: string;
  darkBg: string;
  iconColor: string;
  darkIconColor: string;
};

const activities: Activity[] = [
  {
    id: 1,
    title: "New order #ORD-1022 received",
    description: "Order amount ₹11,250",
    time: "2 min ago",
    icon: <ShoppingCartOutlinedIcon />,
    background: "#E8F7ED",
    darkBg: "rgba(34, 197, 94, 0.2)",
    iconColor: "#16803C",
    darkIconColor: "#4ADE80",
  },
  {
    id: 2,
    title: "New user registered",
    description: "Michael Johnson",
    time: "15 min ago",
    icon: <PersonAddAltOutlinedIcon />,
    background: "#E8F0FF",
    darkBg: "rgba(59, 130, 246, 0.2)",
    iconColor: "#356AE6",
    darkIconColor: "#60A5FA",
  },
  {
    id: 3,
    title: "Revenue goal reached!",
    description: "You've reached 80% of your monthly goal.",
    time: "1 hr ago",
    icon: <MonetizationOnOutlinedIcon />,
    background: "#FFF4E5",
    darkBg: "rgba(245, 158, 11, 0.2)",
    iconColor: "#D97706",
    darkIconColor: "#FBBF24",
  },
  {
    id: 4,
    title: "Traffic increased by 25%",
    description: "Compared to yesterday",
    time: "2 hrs ago",
    icon: <TrendingUpOutlinedIcon />,
    background: "#EEF2FF",
    darkBg: "rgba(99, 102, 241, 0.2)",
    iconColor: "#4F46E5",
    darkIconColor: "#818CF8",
  },
  {
    id: 5,
    title: "Server performance alert",
    description: "High memory usage detected",
    time: "3 hrs ago",
    icon: <ErrorOutlineOutlinedIcon />,
    background: "#FDECEC",
    darkBg: "rgba(239, 68, 68, 0.2)",
    iconColor: "#E5484D",
    darkIconColor: "#F87171",
  },
];

export default function ActivityFeed() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Card
      sx={{
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        boxShadow: "none",
      }}
    >
      <CardContent
        sx={{
          p: 0,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            px: 2.5,
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography fontWeight={700} fontSize={16} color="text.primary">
            Activity Feed
          </Typography>

          <Button
            size="small"
            variant="outlined"
            sx={{
              textTransform: "none",
              fontSize: 12,
              borderColor: "divider",
              color: "text.primary",
            }}
          >
            View All
          </Button>
        </Box>

        <Divider />

        {/* Activities */}
        <Box>
          {activities.map((activity, index) => (
            <Box key={activity.id}>
              <Box
                sx={{
                  display: "flex",
                  gap: 1.5,
                  px: 2.5,
                  py: 1.6,
                }}
              >
                {/* Icon */}
                <Box
                  sx={{
                    minWidth: 34,
                    width: 34,
                    height: 34,
                    borderRadius: 1.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: isDark ? activity.darkBg : activity.background,
                    color: isDark ? activity.darkIconColor : activity.iconColor,
                    "& svg": {
                      fontSize: 18,
                    },
                  }}
                >
                  {activity.icon}
                </Box>

                {/* Content */}
                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 1,
                    }}
                  >
                    <Typography
                      fontSize={13}
                      fontWeight={600}
                      sx={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {activity.title}
                    </Typography>

                    <Typography
                      fontSize={11}
                      color="text.secondary"
                      whiteSpace="nowrap"
                    >
                      {activity.time}
                    </Typography>
                  </Box>

                  <Typography
                    fontSize={12}
                    color="text.secondary"
                    sx={{
                      mt: 0.3,
                    }}
                  >
                    {activity.description}
                  </Typography>
                </Box>
              </Box>

              {index !== activities.length - 1 && <Divider sx={{ mx: 2.5 }} />}
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
