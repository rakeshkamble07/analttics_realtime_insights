"use client";

import React, { useState } from "react";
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
  PersonOutlined,
  EmailOutlined,
  PhoneOutlined,
  LockOutlined,
  VisibilityOutlined,
  VisibilityOffOutlined,
  KeyboardArrowDown,
  SecurityOutlined,
  AnalyticsOutlined,
} from "@mui/icons-material";
import SocialLoginButtons from "@/features/auth/SocialLoginButtons";
import AuthThemeToggle from "@/features/auth/AuthThemeToggle";
import { getApiErrorMessage, useRegisterMutation } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function SignupForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [register] = useRegisterMutation();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleChange =
    (field: keyof typeof formData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((previous) => ({
        ...previous,
        [field]: event.target.value,
      }));
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setErrorMessage("");
    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }
    if (!agreeTerms) {
      setErrorMessage("Please accept the Terms of Service and Privacy Policy.");
      return;
    }

    setIsSubmitting(true);
    try {
      await register({
        first_name: formData.firstName.trim(),
        last_name: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        password: formData.password,
        agree_terms: true,
      }).unwrap();
      router.push("/dashboard");
    } catch (error) {
      setErrorMessage(
        getApiErrorMessage(
          error,
          "Unable to create your account. Please try again.",
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "var(--surface)",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        px: {
          xs: 3,
          sm: 4,
          md: 6,
          lg: 8,
        },
        py: {
          xs: 3,
          sm: 4,
          md: 5,
        },
      }}
    >
      {/* Top Bar: Mobile Branding & Sign In Link */}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          mb: { xs: 2, md: 0 },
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

        {/* Sign in link */}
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
              fontSize: {
                xs: 12,
                sm: 14,
              },
            }}
          >
            Already have an account?
          </Typography>

          <Link
            href="/login"
            underline="none"
            sx={{
              color: "#4f2df5",
              fontSize: {
                xs: 12,
                sm: 14,
              },
              fontWeight: 600,

              "&:hover": {
                color: "#3920d0",
              },
            }}
          >
            Sign in
          </Link>
        </Box>
      </Box>

      <Box
        sx={{
          width: "100%",
          maxWidth: 680,
          margin: "auto",
          py: {
            xs: 2,
            sm: 3,
            md: 4,
          },
        }}
      >
        <Typography
          component="h1"
          sx={{
            color: "var(--text-primary)",
            fontSize: {
              xs: 30,
              sm: 36,
              md: 38,
            },
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: "-0.7px",
          }}
        >
          Create your account
        </Typography>

        <Typography
          sx={{
            mt: 1.2,
            color: "var(--text-secondary)",
            fontSize: {
              xs: 14,
              sm: 15,
            },
            lineHeight: 1.5,
          }}
        >
          Fill in your details below to get started.
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            mt: {
              xs: 3,
              md: 4,
            },
          }}
        >
          {errorMessage && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {errorMessage}
            </Alert>
          )}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
              },
              gap: {
                xs: 2,
                sm: 2,
              },
            }}
          >
            <FormField
              label="First name"
              placeholder="Enter your first name"
              value={formData.firstName}
              onChange={handleChange("firstName")}
              icon={<PersonOutlined />}
            />

            <FormField
              label="Last name"
              placeholder="Enter your last name"
              value={formData.lastName}
              onChange={handleChange("lastName")}
              icon={<PersonOutlined />}
            />
          </Box>

          <Box sx={{ mt: 2.5 }}>
            <FormField
              label="Email address"
              placeholder="Enter your email address"
              type="email"
              value={formData.email}
              onChange={handleChange("email")}
              icon={<EmailOutlined />}
            />
          </Box>

          <Box sx={{ mt: 2.5 }}>
            <Typography component="label" sx={labelStyles}>
              Phone number{" "}
              <Box
                component="span"
                sx={{
                  color: "var(--text-muted)",
                  fontWeight: 400,
                }}
              >
                (optional)
              </Box>
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "stretch",
                width: "100%",
                height: 54,
                border: "1px solid #d7deeb",
                borderRadius: "8px",
                backgroundColor: "var(--surface)",
                overflow: "hidden",
                transition: "border-color 0.2s ease",
                "&:hover": {
                  borderColor: "#aeb9cc",
                },
                "&:focus-within": {
                  borderColor: "#5634f5",
                  borderWidth: "1.5px",
                },
              }}
            >
              <Box
                sx={{
                  width: 54,

                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",

                  flexShrink: 0,
                }}
              >
                <PhoneOutlined
                  sx={{
                    color: "var(--text-muted)",
                    fontSize: 22,
                  }}
                />
              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  px: 1.2,
                  borderRight: "1px solid #d7deeb",
                  cursor: "pointer",
                  flexShrink: 0,
                  "&:hover": {
                    backgroundColor: "var(--surface-muted)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: 18,
                    lineHeight: 1,
                    mr: 0.8,
                  }}
                >
                  🇮🇳
                </Typography>

                <Typography
                  sx={{
                    color: "var(--text-primary)",
                    fontSize: 14,
                    fontWeight: 500,
                  }}
                >
                  +91
                </Typography>

                <KeyboardArrowDown
                  sx={{
                    ml: 0.5,
                    color: "var(--text-muted)",
                    fontSize: 18,
                  }}
                />
              </Box>
              <Box
                component="input"
                type="tel"
                value={formData.phone}
                onChange={handleChange("phone")}
                placeholder="Enter your phone number"
                sx={{
                  flex: 1,
                  minWidth: 0,
                  border: "none",
                  outline: "none",
                  px: 2,
                  fontFamily: "inherit",
                  fontSize: 14,
                  color: "var(--text-primary)",
                  backgroundColor: "transparent",
                  "&::placeholder": {
                    color: "var(--text-muted)",
                    opacity: 1,
                  },
                }}
              />
            </Box>
          </Box>

          {/* <Box sx={{ mt: 2.5 }}>
            <Typography component="label" sx={labelStyles}>
              Phone number{" "}
              <Box
                component="span"
                sx={{
                  color: "var(--text-muted)",
                  fontWeight: 400,
                }}
              >
                (optional)
              </Box>
            </Typography>

            <TextField
              fullWidth
              value={formData.phone}
              onChange={handleChange("phone")}
              placeholder="Enter your phone number"
              type="tel"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneOutlined sx={iconStyles} />
                    </InputAdornment>
                  ),

                endAdornment: (
                  <InputAdornment position="end" sx={{ mr: 0.5 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.7,
                      }}
                    >
                      <Typography
                        sx={{
                          color: "var(--text-primary)",
                          fontSize: 14,
                          fontWeight: 500,
                        }}
                      >
                        🇮🇳
                      </Typography>

                      <Typography
                        sx={{
                          color: "var(--text-primary)",
                          fontSize: 14,
                          fontWeight: 500,
                        }}
                      >
                        +91
                      </Typography>

                      <KeyboardArrowDown
                        sx={{
                          fontSize: 18,
                          color: "var(--text-muted)",
                        }}
                      />
                    </Box>
                  </InputAdornment>
                ),
              }}}
              sx={{
                ...inputStyles,

                "& .MuiOutlinedInput-root": {
                  ...inputStyles["& .MuiOutlinedInput-root"],

                  pr: 1,
                },
              }}
            />
          </Box> */}

          <Box sx={{ mt: 2.5 }}>
            <FormField
              label="Password"
              placeholder="Create a password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange("password")}
              icon={<LockOutlined />}
              endIcon={
                <IconButton
                  edge="end"
                  onClick={() => setShowPassword((previous) => !previous)}
                >
                  {showPassword ? (
                    <VisibilityOffOutlined sx={visibilityStyles} />
                  ) : (
                    <VisibilityOutlined sx={visibilityStyles} />
                  )}
                </IconButton>
              }
            />

            <Typography
              sx={{
                mt: 0.8,
                color: "var(--text-muted)",
                fontSize: 12,
                lineHeight: 1.4,
              }}
            >
              Must be at least 8 characters with a mix of letters, numbers &
              symbols
            </Typography>
          </Box>

          {/* Confirm Password */}

          <Box sx={{ mt: 2.5 }}>
            <FormField
              label="Confirm password"
              placeholder="Confirm your password"
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={handleChange("confirmPassword")}
              icon={<LockOutlined />}
              endIcon={
                <IconButton
                  edge="end"
                  onClick={() =>
                    setShowConfirmPassword((previous) => !previous)
                  }
                >
                  {showConfirmPassword ? (
                    <VisibilityOffOutlined sx={visibilityStyles} />
                  ) : (
                    <VisibilityOutlined sx={visibilityStyles} />
                  )}
                </IconButton>
              }
            />
          </Box>

          {/* Terms */}

          <FormControlLabel
            sx={{
              mt: 1.5,
              ml: -0.5,

              alignItems: "center",

              "& .MuiFormControlLabel-label": {
                fontSize: {
                  xs: 11,
                  sm: 13,
                },

                color: "var(--text-secondary)",
              },
            }}
            control={
              <Checkbox
                checked={agreeTerms}
                onChange={(event) => setAgreeTerms(event.target.checked)}
                sx={{
                  color: "#c3cada",

                  "&.Mui-checked": {
                    color: "#5634f5",
                  },
                }}
              />
            }
            label={
              <>
                I agree to the{" "}
                <Link href="/terms" underline="none" sx={linkStyles}>
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" underline="none" sx={linkStyles}>
                  Privacy Policy
                </Link>
              </>
            }
          />

          {/* Create Account */}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={isSubmitting}
            sx={{
              mt: 2,

              height: {
                xs: 52,
                sm: 56,
              },

              borderRadius: 1.5,

              background: "linear-gradient(90deg, #5630ef 0%, #4c2bea 100%)",

              textTransform: "none",

              fontSize: {
                xs: 15,
                sm: 17,
              },

              fontWeight: 600,

              boxShadow: "0 8px 20px rgba(83, 48, 239, 0.18)",

              "&:hover": {
                background: "linear-gradient(90deg, #4925dc 0%, #4022d4 100%)",
              },
            }}
          >
            {isSubmitting ? "Creating account..." : "Create account"}
          </Button>
        </Box>

        {/* -------------------------------- */}
        {/* Social login                     */}
        {/* -------------------------------- */}

        <SocialLoginButtons
        // dividerText="or sign up with"
        />

        {/* -------------------------------- */}
        {/* Security                         */}
        {/* -------------------------------- */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,

            mt: {
              xs: 3,
              md: 4,
            },
          }}
        >
          <SecurityOutlined
            sx={{
              color: "#22a85a",
              fontSize: 20,
            }}
          />

          <Typography
            sx={{
              color: "var(--text-secondary)",
              fontSize: 13,
            }}
          >
            Your data is 100% secure and protected
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

function FormField({
  label,
  placeholder,
  value,
  onChange,
  icon,
  type = "text",
  endIcon,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  icon: React.ReactNode;
  type?: string;
  endIcon?: React.ReactNode;
}) {
  return (
    <Box sx={{ width: "100%" }}>
      <Typography component="label" sx={labelStyles}>
        {label}
      </Typography>

      <TextField
        fullWidth
        variant="outlined"
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">{icon}</InputAdornment>
            ),

            endAdornment: endIcon ? (
              <InputAdornment position="end">{endIcon}</InputAdornment>
            ) : undefined,
          },
        }}
        sx={inputStyles}
      />
    </Box>
  );
}

/* ================================================= */
/* Styles                                            */
/* ================================================= */

const labelStyles = {
  display: "block",

  mb: 0.9,

  color: "var(--text-primary)",

  fontSize: {
    xs: 13,
    sm: 14,
  },

  fontWeight: 600,
};

const iconStyles = {
  color: "var(--text-muted)",
  fontSize: 22,
};

const visibilityStyles = {
  color: "var(--text-muted)",
  fontSize: 21,
};

const linkStyles = {
  color: "#4f2df5",
  fontWeight: 500,

  "&:hover": {
    color: "#3920d0",
  },
};

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    height: {
      xs: 50,
      sm: 54,
    },

    borderRadius: 1.5,

    backgroundColor: "var(--surface)",

    "& fieldset": {
      borderColor: "var(--border)",
      borderWidth: 1.3,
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

    fontSize: {
      xs: 13,
      sm: 14,
    },

    "&::placeholder": {
      color: "var(--text-muted)",
      opacity: 1,
    },
  },
};
