"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { useThemeContext } from "@/context/ThemeContext";

export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  align?: "left" | "center" | "right";
  render?: (value: unknown, row: T) => React.ReactNode;
}

interface ReusableTableProps<T> {
  columns: TableColumn<T>[];
  rows: T[];
  getRowId: (row: T) => string | number;
}

export default function ReusableTable<T>({
  columns,
  rows,
  getRowId,
}: ReusableTableProps<T>) {
  const { resolvedMode } = useThemeContext();
  const isDark = resolvedMode === "dark";

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={String(column.key)}
                align={column.align}
                sx={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: isDark ? "#94A3B8" : "#475467",
                  backgroundColor: isDark ? "#131B2E" : "#FAFBFC",
                  borderBottom: isDark ? "1px solid #1E293B" : "1px solid #EAECF0",
                }}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={getRowId(row)}
              sx={{
                "&:hover": {
                  backgroundColor: isDark ? "#131B2E" : "#F8FAFC",
                },
              }}
            >
              {columns.map((column) => {
                const value = row[column.key as keyof T];

                return (
                  <TableCell
                    key={String(column.key)}
                    align={column.align}
                    sx={{
                      fontSize: 13,
                      color: isDark ? "#E2E8F0" : "#344054",
                      borderBottom: isDark ? "1px solid #1E293B" : "1px solid #F1F5F9",
                    }}
                  >
                    {column.render
                      ? column.render(value, row)
                      : String(value ?? "")}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
