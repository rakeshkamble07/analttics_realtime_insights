"use client";

import React, { useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  FormControl,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Switch,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import {
  AccessTimeOutlined,
  CheckCircleOutlineOutlined,
  CloudDoneOutlined,
  ComputerOutlined,
  DarkModeOutlined,
  DevicesOutlined,
  EmailOutlined,
  KeyOutlined,
  LanguageOutlined,
  LightModeOutlined,
  NotificationsNoneOutlined,
  PaletteOutlined,
  PersonOutlined,
  PhoneIphoneOutlined,
  SaveOutlined,
  SecurityOutlined,
  ShieldOutlined,
  SmartphoneOutlined,
  Visibility,
  VisibilityOff,
  VpnKeyOutlined,
} from "@mui/icons-material";
import { useThemeContext } from "@/context/ThemeContext";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState(0);

  // Global Theme Context
  const { mode: themeMode, setMode: setThemeMode, resolvedMode } = useThemeContext();
  const isDark = resolvedMode === "dark";

  // Snackbar state
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const triggerSaveNotification = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  // Profile Form state
  const [profile, setProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@company.com",
    phone: "+1 (555) 234-5678",
    role: "Analytics Lead (Admin)",
    department: "Data & Growth Analytics",
    bio: "Leading realtime insights and business intelligence operations across marketing, product, and sales.",
  });

  // Security Form state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  // Notifications State
  const [notifications, setNotifications] = useState({
    alertEmails: true,
    weeklyDigest: true,
    dailyRevenue: true,
    thresholdAlerts: true,
    teamMentions: false,
    browserPush: true,
    smsCritical: true,
    smsLogin: false,
  });

  // Preferences State
  const [currency, setCurrency] = useState("INR");
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
  const [language, setLanguage] = useState("en-US");

  return (
    <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto", pb: 6 }}>
      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: isDark ? "#F8FAFC" : "#0F172A",
              fontSize: { xs: 24, md: 28 },
            }}
          >
            Settings
          </Typography>
          <Typography sx={{ color: isDark ? "#94A3B8" : "#64748B", mt: 0.5, fontSize: 14 }}>
            Manage your account preferences, notification channels, and security settings.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Chip
            icon={<CloudDoneOutlined sx={{ fontSize: 16, color: "#10B981 !important" }} />}
            label="All changes synced"
            size="small"
            sx={{
              bgcolor: isDark ? "rgba(16, 185, 129, 0.15)" : "#ECFDF5",
              color: isDark ? "#34D399" : "#065F46",
              fontWeight: 600,
              fontSize: 12,
              border: isDark ? "1px solid rgba(16, 185, 129, 0.3)" : "1px solid #A7F3D0",
            }}
          />
        </Box>
      </Box>

      {/* NAVIGATION TABS */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 2,
          border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
          mb: 3,
          backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
          boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.02)",
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(_, newValue) => setActiveTab(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            px: { xs: 1, sm: 2 },
            minHeight: 52,
            "& .MuiTab-root": {
              textTransform: "none",
              fontWeight: 600,
              fontSize: 13.5,
              minHeight: 52,
              color: isDark ? "#94A3B8" : "#64748B",
              gap: 1,
              px: { xs: 1.5, sm: 2.5 },
              transition: "all 0.15s ease",
              "&.Mui-selected": {
                color: isDark ? "#818CF8" : "#4F2DED",
              },
              "&:hover": {
                color: isDark ? "#A5B4FC" : "#4F2DED",
              },
            },
            "& .MuiTabs-indicator": {
              backgroundColor: isDark ? "#818CF8" : "#4F2DED",
              height: 3,
              borderRadius: "3px 3px 0 0",
            },
          }}
        >
          <Tab icon={<PersonOutlined sx={{ fontSize: 18 }} />} iconPosition="start" label="Profile & Account" />
          <Tab
            icon={<NotificationsNoneOutlined sx={{ fontSize: 18 }} />}
            iconPosition="start"
            label="Notifications"
          />
          <Tab icon={<SecurityOutlined sx={{ fontSize: 18 }} />} iconPosition="start" label="Security & Access" />
          <Tab icon={<PaletteOutlined sx={{ fontSize: 18 }} />} iconPosition="start" label="Preferences & Theme" />
        </Tabs>
      </Paper>

      {/* ========================================================================= */}
      {/* TAB 0: PROFILE & ACCOUNT                                                  */}
      {/* ========================================================================= */}
      {activeTab === 0 && (
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 3.5 },
            borderRadius: 2,
            border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
            backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.02)",
          }}
        >
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ fontSize: 17, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A" }}>
              Profile Details
            </Typography>
            <Typography sx={{ color: isDark ? "#94A3B8" : "#64748B", fontSize: 13.5, mt: 0.25 }}>
              Update your photo, contact info, and team information.
            </Typography>
          </Box>

          <Divider sx={{ mb: 3.5, borderColor: isDark ? "#1E293B" : "#F1F5F9" }} />

          {/* AVATAR SECTION */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "center" },
              gap: 2.5,
              mb: 4,
              p: 2,
              borderRadius: 2,
              bgcolor: isDark ? "#131B2E" : "#F8FAFC",
              border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
            }}
          >
            <Box sx={{ position: "relative" }}>
              <Avatar
                sx={{
                  width: 76,
                  height: 76,
                  bgcolor: "#4F2DED",
                  fontSize: 26,
                  fontWeight: 700,
                  boxShadow: "0 4px 12px rgba(79, 45, 237, 0.25)",
                }}
              >
                JD
              </Avatar>
              <Box
                sx={{
                  position: "absolute",
                  bottom: 2,
                  right: 2,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  bgcolor: "#10B981",
                  border: isDark ? "2px solid #131B2E" : "2px solid #FFFFFF",
                }}
              />
            </Box>

            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontSize: 15, fontWeight: 600, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                Profile Picture
              </Typography>
              <Typography sx={{ fontSize: 12.5, color: isDark ? "#94A3B8" : "#64748B", mt: 0.25, mb: 1.5 }}>
                JPG, GIF, or PNG under 2MB. A square ratio works best.
              </Typography>

              <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
                <Button
                  variant="outlined"
                  size="small"
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: 12.5,
                    borderColor: isDark ? "#334155" : "#CBD5E1",
                    color: isDark ? "#CBD5E1" : "#334155",
                    bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                    borderRadius: 1.5,
                    "&:hover": {
                      borderColor: "#4F2DED",
                      bgcolor: isDark ? "#1E1B4B" : "#EEF2FF",
                      color: isDark ? "#A5B4FC" : "#4F2DED",
                    },
                  }}
                >
                  Change photo
                </Button>
                <Button
                  size="small"
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: 12.5,
                    color: "#EF4444",
                    borderRadius: 1.5,
                    "&:hover": {
                      bgcolor: isDark ? "rgba(239, 68, 68, 0.15)" : "#FEE2E2",
                    },
                  }}
                >
                  Remove
                </Button>
              </Box>
            </Box>
          </Box>

          {/* FORM GRID */}
          <Box
            component="form"
            onSubmit={(e) => {
              e.preventDefault();
              triggerSaveNotification("Profile updated successfully!");
            }}
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2.5,
            }}
          >
            <Box>
              <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                First Name
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={profile.firstName}
                onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                    fontSize: 13.5,
                  },
                }}
              />
            </Box>

            <Box>
              <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                Last Name
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={profile.lastName}
                onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                    fontSize: 13.5,
                  },
                }}
              />
            </Box>

            <Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.75 }}>
                <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155" }}>
                  Email Address
                </Typography>
                <Chip
                  label="Verified"
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: 10,
                    fontWeight: 600,
                    bgcolor: isDark ? "rgba(16, 185, 129, 0.2)" : "#ECFDF5",
                    color: isDark ? "#34D399" : "#059669",
                    "& .MuiChip-label": { px: 0.6 },
                  }}
                />
              </Box>
              <TextField
                fullWidth
                size="small"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlined sx={{ fontSize: 18, color: "var(--text-muted)" }} />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                    fontSize: 13.5,
                  },
                }}
              />
            </Box>

            <Box>
              <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                Phone Number
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                    fontSize: 13.5,
                  },
                }}
              />
            </Box>

            <Box>
              <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                Role
              </Typography>
              <TextField
                fullWidth
                disabled
                size="small"
                value={profile.role}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    bgcolor: isDark ? "#1E293B" : "#F1F5F9",
                    fontSize: 13.5,
                  },
                }}
              />
            </Box>

            <Box>
              <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                Department
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={profile.department}
                onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                    fontSize: 13.5,
                  },
                }}
              />
            </Box>

            <Box sx={{ gridColumn: { xs: "1", sm: "span 2" } }}>
              <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                Bio & Responsibilities
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={3}
                size="small"
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                    fontSize: 13.5,
                  },
                }}
              />
            </Box>

            <Box sx={{ gridColumn: { xs: "1", sm: "span 2" }, mt: 1 }}>
              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveOutlined sx={{ fontSize: 18 }} />}
                sx={{
                  bgcolor: "#4F2DED",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 13.5,
                  px: 3,
                  py: 1,
                  borderRadius: 1.5,
                  boxShadow: "0 2px 6px rgba(79, 45, 237, 0.25)",
                  "&:hover": { bgcolor: "#4326D1" },
                }}
              >
                Save Changes
              </Button>
            </Box>
          </Box>
        </Paper>
      )}

      {/* ========================================================================= */}
      {/* TAB 1: NOTIFICATIONS                                                      */}
      {/* ========================================================================= */}
      {activeTab === 1 && (
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 3.5 },
            borderRadius: 2,
            border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
            backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.02)",
          }}
        >
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ fontSize: 17, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A" }}>
              Notification Channels & Preferences
            </Typography>
            <Typography sx={{ color: isDark ? "#94A3B8" : "#64748B", fontSize: 13.5, mt: 0.25 }}>
              Configure how and when you receive automated platform alerts, summaries, and activity notifications.
            </Typography>
          </Box>

          <Divider sx={{ mb: 3.5, borderColor: isDark ? "#1E293B" : "#F1F5F9" }} />

          <Box sx={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
            {/* EMAIL SECTION */}
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                <EmailOutlined sx={{ fontSize: 18, color: "#4F2DED" }} />
                <Typography sx={{ fontSize: 14, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                  Email Notifications
                </Typography>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <NotificationToggleRow
                  isDark={isDark}
                  checked={notifications.alertEmails}
                  onChange={(val) => setNotifications({ ...notifications, alertEmails: val })}
                  title="Real-time alert emails"
                  description="Receive instant emails whenever critical thresholds, downtime, or anomalies occur."
                />
                <NotificationToggleRow
                  isDark={isDark}
                  checked={notifications.weeklyDigest}
                  onChange={(val) => setNotifications({ ...notifications, weeklyDigest: val })}
                  title="Weekly performance digest"
                  description="Comprehensive weekly summary of revenue metrics, active users, and system growth."
                />
                <NotificationToggleRow
                  isDark={isDark}
                  checked={notifications.dailyRevenue}
                  onChange={(val) => setNotifications({ ...notifications, dailyRevenue: val })}
                  title="Daily order & sales summary"
                  description="A daily evening email showing total orders, conversion rates, and volume."
                />
              </Box>
            </Box>

            <Divider sx={{ borderColor: isDark ? "#1E293B" : "#F1F5F9" }} />

            {/* PUSH & IN-APP SECTION */}
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                <NotificationsNoneOutlined sx={{ fontSize: 18, color: "#7C3AED" }} />
                <Typography sx={{ fontSize: 14, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                  Web & Browser Push Alerts
                </Typography>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <NotificationToggleRow
                  isDark={isDark}
                  checked={notifications.thresholdAlerts}
                  onChange={(val) => setNotifications({ ...notifications, thresholdAlerts: val })}
                  title="System threshold breach alerts"
                  description="Instant in-dashboard notification badge and desktop sound when CPU or error rate spikes."
                />
                <NotificationToggleRow
                  isDark={isDark}
                  checked={notifications.browserPush}
                  onChange={(val) => setNotifications({ ...notifications, browserPush: val })}
                  title="Browser desktop push notifications"
                  description="Deliver real-time web push banners even when the dashboard tab is in the background."
                />
                <NotificationToggleRow
                  isDark={isDark}
                  checked={notifications.teamMentions}
                  onChange={(val) => setNotifications({ ...notifications, teamMentions: val })}
                  title="Team mentions & comments"
                  description="Notify when a teammate tags you in report notes or order review threads."
                />
              </Box>
            </Box>

            <Divider sx={{ borderColor: isDark ? "#1E293B" : "#F1F5F9" }} />

            {/* SMS SECTION */}
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                <SmartphoneOutlined sx={{ fontSize: 18, color: "#059669" }} />
                <Typography sx={{ fontSize: 14, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                  SMS & Urgent Notifications
                </Typography>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <NotificationToggleRow
                  isDark={isDark}
                  checked={notifications.smsCritical}
                  onChange={(val) => setNotifications({ ...notifications, smsCritical: val })}
                  title="Critical outage SMS dispatch"
                  description="Send SMS text alerts directly to your verified mobile number for P0 severity outages."
                />
                <NotificationToggleRow
                  isDark={isDark}
                  checked={notifications.smsLogin}
                  onChange={(val) => setNotifications({ ...notifications, smsLogin: val })}
                  title="New device login verification"
                  description="Receive an SMS alert when an unrecognized IP or browser signs into your account."
                />
              </Box>
            </Box>

            <Box sx={{ mt: 1 }}>
              <Button
                variant="contained"
                onClick={() => triggerSaveNotification("Notification preferences saved successfully!")}
                startIcon={<SaveOutlined sx={{ fontSize: 18 }} />}
                sx={{
                  bgcolor: "#4F2DED",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 13.5,
                  px: 3,
                  py: 1,
                  borderRadius: 1.5,
                  "&:hover": { bgcolor: "#4326D1" },
                }}
              >
                Save Preferences
              </Button>
            </Box>
          </Box>
        </Paper>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: SECURITY & ACCESS                                                  */}
      {/* ========================================================================= */}
      {activeTab === 2 && (
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 3.5 },
            borderRadius: 2,
            border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
            backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.02)",
          }}
        >
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ fontSize: 17, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A" }}>
              Security & Authentication
            </Typography>
            <Typography sx={{ color: isDark ? "#94A3B8" : "#64748B", fontSize: 13.5, mt: 0.25 }}>
              Protect your analytics dashboard with two-factor authentication, strong passwords, and session control.
            </Typography>
          </Box>

          <Divider sx={{ mb: 3.5, borderColor: isDark ? "#1E293B" : "#F1F5F9" }} />

          {/* TWO-FACTOR AUTHENTICATION CARD */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: "space-between",
              p: 2.5,
              borderRadius: 2,
              border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
              bgcolor: isDark ? "#131B2E" : "#F8FAFC",
              gap: 2,
              mb: 4,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  bgcolor: twoFactorEnabled
                    ? isDark
                      ? "rgba(16, 185, 129, 0.2)"
                      : "#ECFDF5"
                    : isDark
                    ? "#1E293B"
                    : "#F1F5F9",
                  color: twoFactorEnabled ? "#10B981" : "#64748B",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <ShieldOutlined sx={{ fontSize: 24 }} />
              </Box>

              <Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography sx={{ fontSize: 15, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                    Two-Factor Authentication (2FA)
                  </Typography>
                  <Chip
                    label={twoFactorEnabled ? "Active" : "Disabled"}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: 11,
                      fontWeight: 700,
                      bgcolor: twoFactorEnabled
                        ? isDark
                          ? "rgba(16, 185, 129, 0.2)"
                          : "#ECFDF5"
                        : isDark
                        ? "rgba(239, 68, 68, 0.2)"
                        : "#FEE2E2",
                      color: twoFactorEnabled ? "#10B981" : "#EF4444",
                    }}
                  />
                </Box>
                <Typography sx={{ fontSize: 13, color: isDark ? "#94A3B8" : "#64748B", mt: 0.5 }}>
                  Adds an additional layer of security by requiring a 6-digit verification code from your authenticator app.
                </Typography>
              </Box>
            </Box>

            <Button
              variant="outlined"
              size="small"
              onClick={() => {
                setTwoFactorEnabled(!twoFactorEnabled);
                triggerSaveNotification(
                  twoFactorEnabled ? "2FA has been disabled." : "2FA has been successfully activated!"
                );
              }}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                fontSize: 12.5,
                borderColor: twoFactorEnabled ? "#EF4444" : "#4F2DED",
                color: twoFactorEnabled ? "#EF4444" : isDark ? "#A5B4FC" : "#4F2DED",
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                borderRadius: 1.5,
                flexShrink: 0,
                "&:hover": {
                  borderColor: twoFactorEnabled ? "#DC2626" : "#4326D1",
                  bgcolor: twoFactorEnabled
                    ? isDark
                      ? "rgba(239, 68, 68, 0.2)"
                      : "#FEF2F2"
                    : isDark
                    ? "#1E1B4B"
                    : "#EEF2FF",
                },
              }}
            >
              {twoFactorEnabled ? "Disable 2FA" : "Set Up 2FA"}
            </Button>
          </Box>

          {/* PASSWORD UPDATE SECTION */}
          <Box sx={{ maxWidth: 560, mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <KeyOutlined sx={{ fontSize: 18, color: "#4F2DED" }} />
              <Typography sx={{ fontSize: 15, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                Change Password
              </Typography>
            </Box>

            <Box
              component="form"
              onSubmit={(e) => {
                e.preventDefault();
                setCurrentPassword("");
                setNewPassword("");
                setConfirmPassword("");
                triggerSaveNotification("Password updated successfully!");
              }}
              sx={{ display: "flex", flexDirection: "column", gap: 2.25 }}
            >
              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                  Current Password
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  type={showCurrentPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                            edge="end"
                          >
                            {showCurrentPassword ? (
                              <VisibilityOff sx={{ fontSize: 18, color: isDark ? "#94A3B8" : undefined }} />
                            ) : (
                              <Visibility sx={{ fontSize: 18, color: isDark ? "#94A3B8" : undefined }} />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 1.5,
                      bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                      fontSize: 13.5,
                    },
                  }}
                />
              </Box>

              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                  New Password
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password (min. 8 characters)"
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            edge="end"
                          >
                            {showNewPassword ? (
                              <VisibilityOff sx={{ fontSize: 18, color: isDark ? "#94A3B8" : undefined }} />
                            ) : (
                              <Visibility sx={{ fontSize: 18, color: isDark ? "#94A3B8" : undefined }} />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 1.5,
                      bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                      fontSize: 13.5,
                    },
                  }}
                />
              </Box>

              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                  Confirm New Password
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat new password"
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            edge="end"
                          >
                            {showConfirmPassword ? (
                              <VisibilityOff sx={{ fontSize: 18, color: isDark ? "#94A3B8" : undefined }} />
                            ) : (
                              <Visibility sx={{ fontSize: 18, color: isDark ? "#94A3B8" : undefined }} />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 1.5,
                      bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                      fontSize: 13.5,
                    },
                  }}
                />
              </Box>

              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 1.5,
                  bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                  border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
                }}
              >
                <Typography sx={{ fontSize: 12, fontWeight: 600, color: isDark ? "#CBD5E1" : "#475569", mb: 0.5 }}>
                  Password Guidelines:
                </Typography>
                <Typography sx={{ fontSize: 11.5, color: isDark ? "#94A3B8" : "#64748B", display: "flex", alignItems: "center", gap: 0.75 }}>
                  <CheckCircleOutlineOutlined sx={{ fontSize: 14, color: "#10B981" }} /> At least 8 characters long
                </Typography>
                <Typography sx={{ fontSize: 11.5, color: isDark ? "#94A3B8" : "#64748B", display: "flex", alignItems: "center", gap: 0.75, mt: 0.25 }}>
                  <CheckCircleOutlineOutlined sx={{ fontSize: 14, color: "#10B981" }} /> Include at least one number or symbol
                </Typography>
              </Box>

              <Box sx={{ mt: 0.5 }}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<VpnKeyOutlined sx={{ fontSize: 18 }} />}
                  sx={{
                    bgcolor: "#4F2DED",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: 13.5,
                    px: 3,
                    py: 1,
                    borderRadius: 1.5,
                    "&:hover": { bgcolor: "#4326D1" },
                  }}
                >
                  Update Password
                </Button>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 3.5, borderColor: isDark ? "#1E293B" : "#F1F5F9" }} />

          {/* ACTIVE SESSIONS SECTION */}
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <DevicesOutlined sx={{ fontSize: 18, color: "#4F2DED" }} />
              <Typography sx={{ fontSize: 15, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                Active Devices & Sessions
              </Typography>
            </Box>
            <Typography sx={{ fontSize: 13, color: isDark ? "#94A3B8" : "#64748B", mb: 2 }}>
              Manage logged-in devices that currently have access to your account.
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 1.75,
                  borderRadius: 1.5,
                  border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
                  bgcolor: isDark ? "#131B2E" : "#FFFFFF",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <ComputerOutlined sx={{ fontSize: 24, color: "#4F2DED" }} />
                  <Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                        Chrome on Windows (Current Session)
                      </Typography>
                      <Chip
                        label="This Device"
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: 10,
                          fontWeight: 700,
                          bgcolor: isDark ? "rgba(16, 185, 129, 0.2)" : "#ECFDF5",
                          color: isDark ? "#34D399" : "#059669",
                        }}
                      />
                    </Box>
                    <Typography sx={{ fontSize: 11.5, color: isDark ? "#94A3B8" : "#64748B", mt: 0.2 }}>
                      Mumbai, India • IP 103.212.x.x • Active now
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 1.75,
                  borderRadius: 1.5,
                  border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
                  bgcolor: isDark ? "#131B2E" : "#FFFFFF",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <PhoneIphoneOutlined sx={{ fontSize: 24, color: isDark ? "#94A3B8" : "#64748B" }} />
                  <Box>
                    <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                      Analytics App on iPhone 15 Pro
                    </Typography>
                    <Typography sx={{ fontSize: 11.5, color: isDark ? "#94A3B8" : "#64748B", mt: 0.2 }}>
                      Bengaluru, India • Last active 2 hours ago
                    </Typography>
                  </Box>
                </Box>
                <Button
                  size="small"
                  sx={{
                    color: "#EF4444",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: 12,
                    "&:hover": { bgcolor: isDark ? "rgba(239, 68, 68, 0.15)" : "#FEF2F2" },
                  }}
                >
                  Revoke
                </Button>
              </Box>
            </Box>
          </Box>
        </Paper>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: PREFERENCES & THEME                                                */}
      {/* ========================================================================= */}
      {activeTab === 3 && (
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 3.5 },
            borderRadius: 2,
            border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
            backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.02)",
          }}
        >
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ fontSize: 17, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A" }}>
              Display & Regional Preferences
            </Typography>
            <Typography sx={{ color: isDark ? "#94A3B8" : "#64748B", fontSize: 13.5, mt: 0.25 }}>
              Customize appearance themes, currency display, language, and regional date formatting.
            </Typography>
          </Box>

          <Divider sx={{ mb: 3.5, borderColor: isDark ? "#1E293B" : "#F1F5F9" }} />

          {/* THEME SELECTION SECTION */}
          <Box sx={{ mb: 4 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A", mb: 1 }}>
              Appearance Theme
            </Typography>
            <Typography sx={{ fontSize: 13, color: isDark ? "#94A3B8" : "#64748B", mb: 2 }}>
              Choose how the analytics dashboard looks to match your work environment.
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                gap: 2,
                maxWidth: 600,
              }}
            >
              {/* Light Mode */}
              <Box
                component="button"
                type="button"
                onClick={() => {
                  setThemeMode("light");
                  triggerSaveNotification("Switched to Light theme.");
                }}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  p: 2,
                  borderRadius: 2,
                  border: "2px solid",
                  borderColor: themeMode === "light" ? "#4F2DED" : isDark ? "#1E293B" : "#E2E8F0",
                  bgcolor: themeMode === "light" ? (isDark ? "#1E1B4B" : "#F5F3FF") : isDark ? "#131B2E" : "#FFFFFF",
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "all 0.15s ease",
                  "&:hover": {
                    borderColor: themeMode === "light" ? "#4F2DED" : isDark ? "#334155" : "#CBD5E1",
                  },
                }}
              >
                <LightModeOutlined
                  sx={{
                    fontSize: 26,
                    color: themeMode === "light" ? "#4F2DED" : isDark ? "#94A3B8" : "#64748B",
                    mb: 1,
                  }}
                />
                <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                  Light Theme
                </Typography>
                <Typography sx={{ fontSize: 11, color: isDark ? "#94A3B8" : "#64748B", mt: 0.25 }}>
                  Clean & sharp contrast
                </Typography>
              </Box>

              {/* Dark Mode */}
              <Box
                component="button"
                type="button"
                onClick={() => {
                  setThemeMode("dark");
                  triggerSaveNotification("Switched to Dark theme.");
                }}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  p: 2,
                  borderRadius: 2,
                  border: "2px solid",
                  borderColor: themeMode === "dark" ? "#4F2DED" : isDark ? "#1E293B" : "#E2E8F0",
                  bgcolor: themeMode === "dark" ? (isDark ? "#1E1B4B" : "#F5F3FF") : isDark ? "#131B2E" : "#FFFFFF",
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "all 0.15s ease",
                  "&:hover": {
                    borderColor: themeMode === "dark" ? "#4F2DED" : isDark ? "#334155" : "#CBD5E1",
                  },
                }}
              >
                <DarkModeOutlined
                  sx={{
                    fontSize: 26,
                    color: themeMode === "dark" ? (isDark ? "#818CF8" : "#4F2DED") : isDark ? "#94A3B8" : "#64748B",
                    mb: 1,
                  }}
                />
                <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                  Dark Theme
                </Typography>
                <Typography sx={{ fontSize: 11, color: isDark ? "#94A3B8" : "#64748B", mt: 0.25 }}>
                  Easy on night-time eyes
                </Typography>
              </Box>

              {/* System Mode */}
              <Box
                component="button"
                type="button"
                onClick={() => {
                  setThemeMode("system");
                  triggerSaveNotification("Switched to System default theme.");
                }}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  p: 2,
                  borderRadius: 2,
                  border: "2px solid",
                  borderColor: themeMode === "system" ? "#4F2DED" : isDark ? "#1E293B" : "#E2E8F0",
                  bgcolor: themeMode === "system" ? (isDark ? "#1E1B4B" : "#F5F3FF") : isDark ? "#131B2E" : "#FFFFFF",
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "all 0.15s ease",
                  "&:hover": {
                    borderColor: themeMode === "system" ? "#4F2DED" : isDark ? "#334155" : "#CBD5E1",
                  },
                }}
              >
                <DevicesOutlined
                  sx={{
                    fontSize: 26,
                    color: themeMode === "system" ? (isDark ? "#818CF8" : "#4F2DED") : isDark ? "#94A3B8" : "#64748B",
                    mb: 1,
                  }}
                />
                <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: isDark ? "#F8FAFC" : "#0F172A" }}>
                  System Default
                </Typography>
                <Typography sx={{ fontSize: 11, color: isDark ? "#94A3B8" : "#64748B", mt: 0.25 }}>
                  Syncs with OS settings
                </Typography>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 3.5, borderColor: isDark ? "#1E293B" : "#F1F5F9" }} />

          {/* REGIONAL SETTINGS */}
          <Box sx={{ maxWidth: 600 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 700, color: isDark ? "#F8FAFC" : "#0F172A", mb: 1.5 }}>
              Regional & Formatting Defaults
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                  Default Currency
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    sx={{
                      borderRadius: 1.5,
                      bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                      fontSize: 13.5,
                    }}
                  >
                    <MenuItem value="INR">INR (₹) - Indian Rupee</MenuItem>
                    <MenuItem value="USD">USD ($) - US Dollar</MenuItem>
                    <MenuItem value="EUR">EUR (€) - Euro</MenuItem>
                    <MenuItem value="GBP">GBP (£) - British Pound</MenuItem>
                    <MenuItem value="JPY">JPY (¥) - Japanese Yen</MenuItem>
                    <MenuItem value="CAD">CAD ($) - Canadian Dollar</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                  Timezone
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    sx={{
                      borderRadius: 1.5,
                      bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                      fontSize: 13.5,
                    }}
                  >
                    <MenuItem value="Asia/Kolkata">Asia/Kolkata (IST, UTC+05:30)</MenuItem>
                    <MenuItem value="America/New_York">America/New_York (EST, UTC-05:00)</MenuItem>
                    <MenuItem value="America/Los_Angeles">America/Los_Angeles (PST, UTC-08:00)</MenuItem>
                    <MenuItem value="Europe/London">Europe/London (GMT, UTC+00:00)</MenuItem>
                    <MenuItem value="Europe/Berlin">Europe/Berlin (CET, UTC+01:00)</MenuItem>
                    <MenuItem value="Asia/Tokyo">Asia/Tokyo (JST, UTC+09:00)</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                  Date Display Format
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={dateFormat}
                    onChange={(e) => setDateFormat(e.target.value)}
                    sx={{
                      borderRadius: 1.5,
                      bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                      fontSize: 13.5,
                    }}
                  >
                    <MenuItem value="DD/MM/YYYY">DD/MM/YYYY (e.g. 24/10/2026)</MenuItem>
                    <MenuItem value="MM/DD/YYYY">MM/DD/YYYY (e.g. 10/24/2026)</MenuItem>
                    <MenuItem value="YYYY-MM-DD">YYYY-MM-DD (e.g. 2026-10-24)</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#CBD5E1" : "#334155", mb: 0.75 }}>
                  Language
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    sx={{
                      borderRadius: 1.5,
                      bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                      fontSize: 13.5,
                    }}
                  >
                    <MenuItem value="en-US">English (United States)</MenuItem>
                    <MenuItem value="en-GB">English (United Kingdom)</MenuItem>
                    <MenuItem value="hi-IN">Hindi (हिन्दी)</MenuItem>
                    <MenuItem value="es-ES">Spanish (Español)</MenuItem>
                    <MenuItem value="fr-FR">French (Français)</MenuItem>
                    <MenuItem value="de-DE">German (Deutsch)</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              <Box sx={{ mt: 1 }}>
                <Button
                  variant="contained"
                  onClick={() => triggerSaveNotification("Preferences updated successfully!")}
                  startIcon={<SaveOutlined sx={{ fontSize: 18 }} />}
                  sx={{
                    bgcolor: "#4F2DED",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: 13.5,
                    px: 3,
                    py: 1,
                    borderRadius: 1.5,
                    "&:hover": { bgcolor: "#4326D1" },
                  }}
                >
                  Save Regional Preferences
                </Button>
              </Box>
            </Box>
          </Box>
        </Paper>
      )}

      {/* SNACKBAR NOTIFICATION FOR USER ACTIONS */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3500}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="success"
          variant="filled"
          sx={{
            width: "100%",
            borderRadius: 2,
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            fontSize: 13.5,
            fontWeight: 600,
          }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}

function NotificationToggleRow({
  isDark,
  checked,
  onChange,
  title,
  description,
}: {
  isDark: boolean;
  checked: boolean;
  onChange: (val: boolean) => void;
  title: string;
  description: string;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        p: 1.75,
        borderRadius: 1.5,
        border: isDark ? "1px solid #1E293B" : "1px solid #E2E8F0",
        bgcolor: checked
          ? isDark
            ? "#1E1B4B"
            : "#FBFBFE"
          : isDark
          ? "#131B2E"
          : "#FFFFFF",
        transition: "all 0.15s ease",
        "&:hover": {
          bgcolor: isDark ? "#1E293B" : "#F8FAFC",
        },
      }}
    >
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ fontWeight: 600, fontSize: 13.5, color: isDark ? "#F8FAFC" : "#0F172A" }}>
          {title}
        </Typography>
        <Typography sx={{ color: isDark ? "#94A3B8" : "#64748B", fontSize: 12.5, mt: 0.25 }}>
          {description}
        </Typography>
      </Box>

      <Switch
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        sx={{
          "& .MuiSwitch-switchBase.Mui-checked": {
            color: "#4F2DED",
          },
          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
            backgroundColor: "#4F2DED",
          },
        }}
      />
    </Box>
  );
}
