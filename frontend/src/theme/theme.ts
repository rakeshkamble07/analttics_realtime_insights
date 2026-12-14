import { createTheme } from "@mui/material/styles";

export const getAppTheme = (mode: "light" | "dark") => {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? "#818CF8" : "#4F2DED",
        light: isDark ? "#A5B4FC" : "#6E52F0",
        dark: isDark ? "#6366F1" : "#3B1FC7",
        contrastText: "#FFFFFF",
      },
      secondary: {
        main: "#10B981",
      },
      background: {
        default: isDark ? "#080C15" : "#F8FAFC",
        paper: isDark ? "#0F172A" : "#FFFFFF",
      },
      text: {
        primary: isDark ? "#F8FAFC" : "#0F172A",
        secondary: isDark ? "#94A3B8" : "#64748B",
      },
      divider: isDark ? "#1E293B" : "#E2E8F0",
    },
    typography: {
      fontFamily: "var(--font-noto-sans), -apple-system, BlinkMacSystemFont, Arial, sans-serif",
      h4: {
        fontWeight: 700,
      },
      body1: {
        fontSize: "15px",
      },
      body2: {
        fontSize: "14px",
      },
    },
    shape: {
      borderRadius: 10,
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
            borderColor: isDark ? "#1E293B" : "#E2E8F0",
            color: isDark ? "#F8FAFC" : "#0F172A",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
            borderColor: isDark ? "#1E293B" : "#E2E8F0",
            color: isDark ? "#F8FAFC" : "#0F172A",
          },
        },
      },
      MuiTableHead: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? "#131B2E" : "#FAFBFC",
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderColor: isDark ? "#1E293B" : "#F1F5F9",
            color: isDark ? "#CBD5E1" : "#334155",
          },
          head: {
            backgroundColor: isDark ? "#131B2E" : "#FAFBFC",
            color: isDark ? "#94A3B8" : "#475569",
            fontWeight: 600,
          },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            "&:hover": {
              backgroundColor: isDark ? "#131B2E !important" : "#F8FAFC !important",
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? "#131B2E" : "#F8FAFC",
            color: isDark ? "#F8FAFC" : "#0F172A",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: isDark ? "#1E293B" : "#E2E8F0",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: isDark ? "#334155" : "#CBD5E1",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: isDark ? "#818CF8" : "#4F2DED",
            },
          },
        },
      },
      MuiSelect: {
        styleOverrides: {
          select: {
            color: isDark ? "#F8FAFC" : "#0F172A",
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
            border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
            color: isDark ? "#F8FAFC" : "#0F172A",
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            color: isDark ? "#CBD5E1" : "#334155",
            "&:hover": {
              backgroundColor: isDark ? "#1E293B" : "#F8FAFC",
            },
            "&.Mui-selected": {
              backgroundColor: isDark ? "#1E1B4B !important" : "#EEF2FF !important",
              color: isDark ? "#818CF8 !important" : "#4F2DED !important",
            },
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: {
            borderColor: isDark ? "#1E293B" : "#F1F5F9",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            borderRadius: 8,
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            color: isDark ? "#94A3B8" : "#64748B",
            "&:hover": {
              backgroundColor: isDark
                ? "rgba(255, 255, 255, 0.05)"
                : "rgba(0, 0, 0, 0.04)",
              color: isDark ? "#F8FAFC" : "#0F172A",
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderColor: isDark ? "#1E293B" : "#E2E8F0",
          },
        },
      },
    },
  });
};

const defaultTheme = getAppTheme("light");
export default defaultTheme;
