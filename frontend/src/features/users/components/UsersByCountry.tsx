"use client";

import { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  LinearProgress,
  ButtonGroup,
  Button,
  CircularProgress,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";

import {
  BarChart,
  Bar,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";

import ChartCard from "./ChartCard";
import { countryData } from "@/data/users";

const COUNTRY_FLAGS: Record<string, string> = {
  India: "🇮🇳",
  "United States": "🇺🇸",
  Brazil: "🇧🇷",
  "United Kingdom": "🇬🇧",
  Canada: "🇨🇦",
};

const COUNTRY_COLORS: Record<string, string> = {
  India: "#4F46E5",
  "United States": "#6366F1",
  Brazil: "#818CF8",
  "United Kingdom": "#38BDF8",
  Canada: "#06B6D4",
};

const rechartsData = countryData.map((d) => {
  const numericUsers = parseInt(d.users.replace(/,/g, ""), 10) || 0;
  return {
    name: d.country,
    country: d.country,
    flag: COUNTRY_FLAGS[d.country] || "🌐",
    users: numericUsers,
    formattedUsers: d.users,
    percentage: d.percentage,
    color: COUNTRY_COLORS[d.country] || "#4F46E5",
  };
});

export default function UsersByCountry() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [activeTab, setActiveTab] = useState<"map" | "chart">("map");
  const [mapLoading, setMapLoading] = useState(true);
  const chartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeTab !== "map") return;

    let isMounted = true;

    const drawMap = () => {
      const gWindow = window as any;
      if (!gWindow.google?.visualization?.GeoChart || !chartRef.current) return;

      const dataTable = gWindow.google.visualization.arrayToDataTable([
        ["Country", "Users"],
        ["India", 8521],
        ["United States", 4256],
        ["Brazil", 2451],
        ["United Kingdom", 1842],
        ["Canada", 1245],
      ]);

      const options = {
        colorAxis: {
          colors: isDark
            ? ["#312E81", "#6366F1", "#C7D2FE"]
            : ["#A5B4FC", "#6366F1", "#3730A3"],
        },
        backgroundColor: "transparent",
        datalessRegionColor: isDark ? "#334155" : "#E2E8F0",
        defaultColor: isDark ? "#1E293B" : "#F1F5F9",
        legend: "none",
        keepAspectRatio: true,
        tooltip: {
          textStyle: {
            color: isDark ? "#F8FAFC" : "#334155",
            fontSize: 12,
          },
          showColorCode: true,
        },
      };

      const chart = new gWindow.google.visualization.GeoChart(chartRef.current);
      chart.draw(dataTable, options);

      if (isMounted) {
        setMapLoading(false);
      }
    };

    const loadGoogleCharts = () => {
      const gWindow = window as any;

      if (gWindow.google?.visualization?.GeoChart) {
        drawMap();
        return;
      }

      if (gWindow.google?.charts) {
        gWindow.google.charts.load("current", { packages: ["geochart"] });
        gWindow.google.charts.setOnLoadCallback(drawMap);
        return;
      }

      const existingScript = document.getElementById("google-charts-script");
      if (!existingScript) {
        const script = document.createElement("script");
        script.id = "google-charts-script";
        script.src = "https://www.gstatic.com/charts/loader.js";
        script.async = true;
        script.onload = () => {
          const g = (window as any).google;
          if (g?.charts) {
            g.charts.load("current", { packages: ["geochart"] });
            g.charts.setOnLoadCallback(drawMap);
          }
        };
        script.onerror = () => {
          if (isMounted) setMapLoading(false);
        };
        document.head.appendChild(script);
      } else {
        const interval = setInterval(() => {
          if (!isMounted) {
            clearInterval(interval);
            return;
          }
          const g = (window as any).google;
          if (g?.visualization?.GeoChart) {
            clearInterval(interval);
            drawMap();
          } else if (g?.charts) {
            clearInterval(interval);
            g.charts.load("current", { packages: ["geochart"] });
            g.charts.setOnLoadCallback(drawMap);
          }
        }, 80);

        setTimeout(() => {
          clearInterval(interval);
          if (isMounted) setMapLoading(false);
        }, 5000);
      }
    };

    loadGoogleCharts();

    const handleResize = () => {
      if (chartRef.current) {
        drawMap();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      isMounted = false;
      window.removeEventListener("resize", handleResize);
    };
  }, [activeTab, isDark]);

  return (
    <ChartCard title="Users by Country">
      <Box sx={{ position: "relative", minHeight: 220 }}>
        {/* Header Bar with View Toggle */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1.2,
          }}
        >
          <Typography fontSize={11.5} color="text.secondary">
            Top 5 regional markets
          </Typography>

          <ButtonGroup size="small" sx={{ height: 26 }}>
            <Button
              variant={activeTab === "map" ? "contained" : "outlined"}
              onClick={() => setActiveTab("map")}
              startIcon={<PublicOutlinedIcon sx={{ fontSize: 14 }} />}
              sx={{
                fontSize: 11,
                textTransform: "none",
                py: 0.2,
                px: 1,
                bgcolor:
                  activeTab === "map" ? "primary.main" : "transparent",
                color:
                  activeTab === "map" ? "#fff" : "text.secondary",
                borderColor: "var(--border)",
                "&:hover": {
                  bgcolor: activeTab === "map" ? "primary.dark" : "action.hover",
                },
              }}
            >
              World Map
            </Button>
            <Button
              variant={activeTab === "chart" ? "contained" : "outlined"}
              onClick={() => setActiveTab("chart")}
              startIcon={<BarChartOutlinedIcon sx={{ fontSize: 14 }} />}
              sx={{
                fontSize: 11,
                textTransform: "none",
                py: 0.2,
                px: 1,
                bgcolor:
                  activeTab === "chart" ? "primary.main" : "transparent",
                color:
                  activeTab === "chart" ? "#fff" : "text.secondary",
                borderColor: "var(--border)",
                "&:hover": {
                  bgcolor: activeTab === "chart" ? "primary.dark" : "action.hover",
                },
              }}
            >
              Bar Chart
            </Button>
          </ButtonGroup>
        </Box>

        {activeTab === "map" ? (
          /* Official GeoChart World Map + Country List */
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: { xs: 2, md: 3 },
              alignItems: "stretch",
              minHeight: 230,
            }}
          >
            {/* GeoChart Container */}
            <Box
              sx={{
                flex: { xs: "none", md: "1.4" },
                width: "100%",
                height: 230,
                position: "relative",
                borderRadius: 2,
                bgcolor: "var(--surface-muted)",
                border: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                p: 0.5,
                flexShrink: 0,
              }}
            >
              {mapLoading && (
                <Box
                  sx={{
                    position: "absolute",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <CircularProgress size={24} color="primary" />
                  <Typography fontSize={11} color="text.secondary">
                    Loading map...
                  </Typography>
                </Box>
              )}

              <Box
                ref={chartRef}
                sx={{
                  width: "100%",
                  height: "100%",
                  "& svg": {
                    width: "100% !important",
                    height: "100% !important",
                    borderRadius: "6px",
                  },
                }}
              />
            </Box>

            {/* Country Ranking List on Right */}
            <Box
              sx={{
                flex: 1,
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 1.2,
                justifyContent: "center",
              }}
            >
              {countryData.map((country, index) => {
                const flag = COUNTRY_FLAGS[country.country] || "🌐";
                const color = COUNTRY_COLORS[country.country] || "#4F46E5";
                const numericPercent = parseFloat(country.percentage);

                return (
                  <Box
                    key={country.country}
                    sx={{
                      p: 0.8,
                      px: 1.2,
                      borderRadius: 1.5,
                      bgcolor: "var(--surface-muted)",
                      border: "1px solid var(--border)",
                      transition: "all 0.2s ease",
                      "&:hover": { bgcolor: "var(--surface-muted)", borderColor: "var(--border)" },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 0.5,
                      }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Typography
                          sx={{
                            fontSize: 10,
                            fontWeight: 700,
                            color: "var(--text-muted)",
                            minWidth: 16,
                          }}
                        >
                          #{index + 1}
                        </Typography>
                        <Typography fontSize={14}>{flag}</Typography>
                        <Typography
                          sx={{
                            fontSize: 12.5,
                            fontWeight: 600,
                            color: "var(--text-primary)",
                          }}
                        >
                          {country.country}
                        </Typography>
                      </Box>

                      <Typography
                        sx={{
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: "var(--text-primary)",
                        }}
                      >
                        {country.users}{" "}
                        <Box
                          component="span"
                          sx={{
                            color: "var(--text-muted)",
                            fontWeight: 500,
                            fontSize: 11,
                          }}
                        >
                          ({country.percentage})
                        </Box>
                      </Typography>
                    </Box>

                    {/* Progress Bar */}
                    <LinearProgress
                      variant="determinate"
                      value={numericPercent * 2.5}
                      sx={{
                        height: 5,
                        borderRadius: 2.5,
                        bgcolor: isDark ? "#334155" : "#E2E8F0",
                        "& .MuiLinearProgress-bar": {
                          bgcolor: color,
                          borderRadius: 2.5,
                        },
                      }}
                    />
                  </Box>
                );
              })}
            </Box>
          </Box>
        ) : (
          /* Recharts Horizontal Bar Chart View */
          <Box sx={{ width: "100%", height: 230 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={rechartsData}
                layout="vertical"
                margin={{ top: 4, right: 36, left: 16, bottom: 4 }}
              >
                <XAxis type="number" hide domain={[0, 9500]} />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={(props: any) => {
                    const { x, y, payload } = props;
                    const item = rechartsData.find(
                      (d) => d.name === payload.value
                    );
                    return (
                      <g transform={`translate(${x},${y})`}>
                        <text
                          x={-8}
                          y={4}
                          textAnchor="end"
                          fill={isDark ? "#CBD5E1" : "#334155"}
                          fontSize={11}
                          fontWeight={500}
                        >
                          {item ? `${item.flag} ${item.name}` : payload.value}
                        </text>
                      </g>
                    );
                  }}
                  width={105}
                  axisLine={false}
                  tickLine={false}
                />
                <RechartsTooltip
                  content={({ active, payload }: any) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <Box
                          sx={{
                            bgcolor: "background.paper",
                            color: "text.primary",
                            px: 1.5,
                            py: 1,
                            borderRadius: 1.5,
                            fontSize: 12,
                            minWidth: 140,
                          }}
                        >
                          <Box sx={{ display: "flex", gap: 0.8, mb: 0.4 }}>
                            <Typography fontSize={13}>{data.flag}</Typography>
                            <Typography
                              fontWeight={700}
                              fontSize={12}
                              color="text.primary"
                            >
                              {data.country}
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              gap: 1,
                            }}
                          >
                            <Typography fontSize={11} color="text.secondary">
                              Users:
                            </Typography>
                            <Typography
                              fontSize={11}
                              fontWeight={600}
                              color="text.primary"
                            >
                              {data.formattedUsers}
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              gap: 1,
                            }}
                          >
                            <Typography fontSize={11} color="text.secondary">
                              Share:
                            </Typography>
                            <Typography
                              fontSize={11}
                              fontWeight={700}
                              color="primary.main"
                            >
                              {data.percentage}
                            </Typography>
                          </Box>
                        </Box>
                      );
                    }
                    return null;
                  }}
                />
                <Bar
                  dataKey="users"
                  radius={[0, 6, 6, 0]}
                  barSize={14}
                  background={{
                    fill: isDark ? "#1E293B" : "#F1F5F9",
                    radius: [0, 6, 6, 0],
                  }}
                >
                  {rechartsData.map((entry, index) => (
                    <Cell key={`recharts-cell-${index}`} fill={entry.color} />
                  ))}
                  <LabelList
                    dataKey="percentage"
                    position="right"
                    style={{
                      fontSize: 11,
                      fill: isDark ? "#94A3B8" : "#64748B",
                      fontWeight: 600,
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Box>
        )}
      </Box>
    </ChartCard>
  );
}