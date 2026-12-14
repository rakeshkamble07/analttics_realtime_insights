"use client";

import type { ReactNode } from "react";
import { Box } from "@mui/material";

import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import StatCard from "@/components/ui/StatCard";
import { reportStats } from "@/data/reportsData";

const statIcons: Record<string, ReactNode> = {
  reports: <DescriptionOutlinedIcon sx={{ fontSize: 22, color: "#5b3df5" }} />,
  generated: <BarChartOutlinedIcon sx={{ fontSize: 22, color: "#19a34a" }} />,
  download: <FileDownloadOutlinedIcon sx={{ fontSize: 22, color: "#ff9f1c" }} />,
  schedule: <CalendarMonthOutlinedIcon sx={{ fontSize: 22, color: "#3975ff" }} />,
  time: <AccessTimeOutlinedIcon sx={{ fontSize: 22, color: "#ed4d98" }} />,
  views: <PieChartOutlineOutlinedIcon sx={{ fontSize: 22, color: "#6741ef" }} />,
};

const iconBackgrounds: Record<string, string> = {
  reports: "#eee9ff",
  generated: "#e8f8ed",
  download: "#fff1dd",
  schedule: "#eaf1ff",
  time: "#ffeaf4",
  views: "#eeeaff",
};

export default function ReportStats() {
  return (
    <>
      {reportStats.map((item) => (
        <Box key={item.title} sx={{ height: "100%" }}>
          <StatCard
            title={item.title}
            value={item.value}
            change={item.change}
            comparison={item.comparison}
            positive={item.trend !== "down"}
            icon={statIcons[item.icon]}
            iconBackground={iconBackgrounds[item.icon]}
          />
        </Box>
      ))}
    </>
  );
}
