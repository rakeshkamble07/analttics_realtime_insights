"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Alert, Box, Button, CircularProgress } from "@mui/material";
import {
  getApiErrorMessage,
  useGetCurrentUserQuery,
} from "@/lib/api";

export default function DashboardAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { data, error, isLoading, refetch } = useGetCurrentUserQuery();

  const isUnauthorized =
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    error.status === 401;

  useEffect(() => {
    if (isUnauthorized) {
      router.replace("/login");
    }
  }, [isUnauthorized, router]);

  if (isUnauthorized) return null;

  if (error) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          p: 3,
          bgcolor: "var(--background)",
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 440 }}>
          <Alert
            severity="error"
            action={
              <Button
                color="inherit"
                size="small"
                onClick={() => void refetch()}
              >
                Retry
              </Button>
            }
          >
            {getApiErrorMessage(error, "Unable to verify your session.")}
          </Alert>
        </Box>
      </Box>
    );
  }

  if (isLoading || !data) {
    return (
      <Box
        role="status"
        aria-label="Verifying your session"
        sx={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          bgcolor: "var(--background)",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return children;
}
