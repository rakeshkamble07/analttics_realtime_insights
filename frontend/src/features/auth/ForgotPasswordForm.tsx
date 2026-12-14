"use client";

import { useState } from "react";
import {
  Box,
  Button,
  InputAdornment,
  Link,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import {
  EmailOutlined,
  ArrowBack,
  ShieldOutlined,
  AnalyticsOutlined,
  CheckCircleOutlined,
} from "@mui/icons-material";
import AuthThemeToggle from "@/features/auth/AuthThemeToggle";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        px: {
          xs: 3,
          sm: 5,
          md: 8,
          lg: 9,
        },
        py: {
          xs: 4,
          md: 5,
        },
        backgroundColor: "var(--surface)",
      }}
    >
      {/* Top Bar: Mobile Branding & Back to Login */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          width: "100%",
          mb: { xs: 3, md: 0 },
        }}
      >
        {/* Mobile Brand Logo */}
        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            alignItems: "center",
            gap: 1,
          }}
        >
          <AnalyticsOutlined sx={{ fontSize: 28, color: "#4f2df5" }} />
          <Typography sx={{ fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>
            Analytics
          </Typography>
        </Box>

        {/* Back to sign in */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            ml: "auto",
          }}
        >
          <AuthThemeToggle />
          <ArrowBack sx={{ fontSize: 16, color: "#4f2df5" }} />
          <Link
            href="/login"
            underline="none"
            sx={{
              color: "#4f2df5",
              fontSize: 14,
              fontWeight: 600,
              "&:hover": {
                color: "#3920d0",
              },
            }}
          >
            Back to sign in
          </Link>
        </Box>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 560,
          margin: "auto",
        }}
      >
        {submitted ? (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                backgroundColor: "rgba(34, 168, 90, 0.12)",
                color: "#22a85a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px auto",
              }}
            >
              <CheckCircleOutlined sx={{ fontSize: 36 }} />
            </Box>

            <Typography
              component="h1"
              sx={{
                color: "var(--text-primary)",
                fontSize: { xs: 28, md: 36 },
                fontWeight: 700,
                lineHeight: 1.2,
              }}
            >
              Check your email
            </Typography>

            <Typography
              sx={{
                mt: 1.5,
                color: "var(--text-secondary)",
                fontSize: 16,
                lineHeight: 1.6,
                maxWidth: 440,
                mx: "auto",
              }}
            >
              We&apos;ve sent password reset instructions to{" "}
              <Box component="span" sx={{ fontWeight: 600, color: "var(--text-primary)" }}>
                {email}
              </Box>
              . Please check your inbox and spam folder.
            </Typography>

            <Button
              variant="contained"
              onClick={() => setSubmitted(false)}
              sx={{
                mt: 4,
                height: 52,
                px: 4,
                borderRadius: 1.5,
                background: "linear-gradient(90deg, #5630ef 0%, #4d2bea 100%)",
                color: "#ffffff",
                textTransform: "none",
                fontSize: 16,
                fontWeight: 600,
                boxShadow: "0 8px 20px rgba(83, 48, 239, 0.20)",
                "&:hover": {
                  background: "linear-gradient(90deg, #4925dc 0%, #4022d4 100%)",
                },
              }}
            >
              Resend email
            </Button>
          </Box>
        ) : (
          <>
            <Typography
              component="h1"
              sx={{
                color: "var(--text-primary)",
                fontSize: {
                  xs: 34,
                  md: 42,
                },
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: "-0.8px",
              }}
            >
              Forgot password?
            </Typography>

            <Typography
              sx={{
                mt: 1.5,
                color: "var(--text-secondary)",
                fontSize: 17,
                lineHeight: 1.5,
              }}
            >
              No worries! Enter the email associated with your account and we&apos;ll send you a reset link.
            </Typography>

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                mt: 5,
              }}
            >
              <Typography
                component="label"
                htmlFor="reset-email"
                sx={{
                  display: "block",
                  mb: 1.2,
                  color: "var(--text-primary)",
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                Email address
              </Typography>

              <TextField
                id="reset-email"
                name="email"
                type="email"
                fullWidth
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your registered email"
                autoComplete="email"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlined
                          sx={{
                            color: "var(--text-muted)",
                            fontSize: 24,
                          }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={inputStyles}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  mt: 3.5,
                  height: 58,
                  borderRadius: 1.5,
                  background: "linear-gradient(90deg, #5630ef 0%, #4d2bea 100%)",
                  color: "#ffffff",
                  textTransform: "none",
                  fontSize: 18,
                  fontWeight: 600,
                  boxShadow: "0 8px 20px rgba(83, 48, 239, 0.20)",
                  "&:hover": {
                    background: "linear-gradient(90deg, #4925dc 0%, #4022d4 100%)",
                  },
                }}
              >
                Send reset link
              </Button>
            </Box>
          </>
        )}

        {/* Security Message */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
            mt: 6,
          }}
        >
          <ShieldOutlined
            sx={{
              color: "#22a85a",
              fontSize: 22,
            }}
          />

          <Typography
            sx={{
              color: "var(--text-secondary)",
              fontSize: 14,
            }}
          >
            Your data is 100% secure and protected
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    height: 64,
    borderRadius: 1.5,
    backgroundColor: "var(--surface)",

    "& fieldset": {
      borderColor: "var(--border)",
      borderWidth: 1.5,
    },

    "&:hover fieldset": {
      borderColor: "#aeb9cc",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#5634f5",
      borderWidth: 1.5,
    },
  },

  "& .MuiInputBase-input": {
    color: "var(--text-primary)",
    fontSize: 16,

    "&::placeholder": {
      color: "var(--text-muted)",
      opacity: 1,
    },
  },

  "& .MuiInputAdornment-root": {
    marginRight: 1,
  },
};
