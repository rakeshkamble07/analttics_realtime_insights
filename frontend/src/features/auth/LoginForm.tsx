"use client";

import { useState } from "react";

import {
  Box,
  Alert,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import {
  EmailOutlined,
  LockOutlined,
  Visibility,
  VisibilityOff,
  ShieldOutlined,
  AnalyticsOutlined,
} from "@mui/icons-material";
import SocialLoginButtons from "@/features/auth/SocialLoginButtons";
import AuthThemeToggle from "@/features/auth/AuthThemeToggle";
import { getApiErrorMessage, useLoginMutation } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [login] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await login({ email: email.trim(), password }).unwrap();
      router.push("/dashboard");
    } catch (error) {
      setErrorMessage(
        getApiErrorMessage(error, "Unable to sign in. Please try again."),
      );
    } finally {
      setIsSubmitting(false);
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
      {/* Top Bar: Mobile Branding & Sign Up Link */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          flexWrap: "wrap",
          mb: { xs: 3, md: 0 },
        }}
      >
        {/* Mobile Brand Logo (hidden on desktop where left panel is shown) */}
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

        {/* Top Sign Up Link */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            ml: "auto",
          }}
        >
          <AuthThemeToggle />
          <Typography
            sx={{
              color: "var(--text-secondary)",
              fontSize: 14,
            }}
          >
            Don&apos;t have an account?
          </Typography>

          <Link
            href="/signup"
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
            Sign up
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
        {/* Heading */}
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
          Sign in
        </Typography>

        <Typography
          sx={{
            mt: 1.5,
            color: "var(--text-secondary)",
            fontSize: 17,
            lineHeight: 1.5,
          }}
        >
          Welcome back! Please enter your details.
        </Typography>

        {/* Login Form */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            mt: 5,
          }}
        >
          {errorMessage && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {errorMessage}
            </Alert>
          )}

          {/* Email */}
          <Typography
            component="label"
            htmlFor="email"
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
            id="email"
            name="email"
            type="email"
            fullWidth
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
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

          {/* Password */}
          <Typography
            component="label"
            htmlFor="password"
            sx={{
              display: "block",
              mt: 3.5,
              mb: 1.2,
              color: "var(--text-primary)",
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            Password
          </Typography>

          <TextField
            id="password"
            name="password"
            fullWidth
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined
                      sx={{
                        color: "var(--text-muted)",
                        fontSize: 24,
                      }}
                    />
                  </InputAdornment>
                ),

                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      type="button"
                      onClick={() => setShowPassword((previous) => !previous)}
                      edge="end"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <VisibilityOff
                          sx={{
                            color: "var(--text-muted)",
                          }}
                        />
                      ) : (
                        <Visibility
                          sx={{
                            color: "var(--text-muted)",
                          }}
                        />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
            sx={inputStyles}
          />

          {/* Forgot Password */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              mt: 2.5,
            }}
          >
            <Link
              href="/forgot-password"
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
              Forgot password?
            </Link>
          </Box>

          {/* Remember Me */}
          <FormControlLabel
            control={
              <Checkbox
                defaultChecked
                sx={{
                  p: 0.5,
                  mr: 1,

                  color: "#c6ccda",

                  "&.Mui-checked": {
                    color: "#5634f5",
                  },
                }}
              />
            }
            label="Remember me"
            sx={{
              mt: 1.5,
              ml: 0,

              "& .MuiFormControlLabel-label": {
                color: "var(--text-secondary)",
                fontSize: 15,
              },
            }}
          />

          {/* Sign In Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={isSubmitting}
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
            {isSubmitting ? "Signing in..." : "Sign in"}
          </Button>
        </Box>

        {/* Social Login */}
        <SocialLoginButtons />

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

/* -------------------------------- */
/* TextField styles                 */
/* -------------------------------- */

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
