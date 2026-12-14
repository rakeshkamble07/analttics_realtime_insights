import { Chip } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import { OrderStatus } from "../order.types";

interface Props {
  status: OrderStatus;
}

const statusStyles: Record<
  OrderStatus,
  {
    background: string;
    color: string;
    darkBg: string;
    darkColor: string;
  }
> = {
  Completed: {
    background: "#E8F8EF",
    color: "#16803C",
    darkBg: "rgba(34, 197, 94, 0.15)",
    darkColor: "#4ADE80",
  },
  Processing: {
    background: "#EAF2FF",
    color: "#356AE6",
    darkBg: "rgba(59, 130, 246, 0.15)",
    darkColor: "#60A5FA",
  },
  Cancelled: {
    background: "#FFE9EA",
    color: "#E5484D",
    darkBg: "rgba(239, 68, 68, 0.15)",
    darkColor: "#F87171",
  },
  Refunded: {
    background: "#F0E9FF",
    color: "#7048C6",
    darkBg: "rgba(167, 139, 250, 0.15)",
    darkColor: "#A78BFA",
  },
};

export default function OrderStatusChip({ status }: Props) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const style = statusStyles[status];

  return (
    <Chip
      label={status}
      size="small"
      sx={{
        height: 22,
        backgroundColor: isDark ? style.darkBg : style.background,
        color: isDark ? style.darkColor : style.color,
        fontSize: 10,
        fontWeight: 600,
        borderRadius: 1,
        "& .MuiChip-label": {
          px: 1,
        },
      }}
    />
  );
}
