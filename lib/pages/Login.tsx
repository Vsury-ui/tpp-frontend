"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/lib/store/hooks";
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
} from "@mui/material";
import { login } from "@/lib/features/auth/authSlice";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import SecurityIcon from "@mui/icons-material/Security";
import SpeedIcon from "@mui/icons-material/Speed";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import styles from "./Login.styles";

const Login = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password");
      return;
    }

    // Mock authentication - dispatch login action
    dispatch(
      login({
        username,
        email: `${username}@example.com`,
      })
    );

    // Navigate to dashboard
    router.push("/dashboard");
  };

  return (
    <Box sx={styles.pageContainer}>
      {/* Left Side - Creative Image/Illustration Section */}
      <Box sx={styles.brandContainer}>
        {/* Decorative circles */}
        <Box sx={styles.decorativeCircleLarge} />
        <Box sx={styles.decorativeCircleSmall} />

        {/* Content */}
        <Box sx={styles.brandContent}>
          <LockOutlinedIcon sx={styles.brandIcon} />
          <Typography variant="h3" sx={styles.brandTitle}>
            Welcome to TPP
          </Typography>
          <Typography variant="h6" sx={styles.brandSubtitle}>
            Secure Admin Dashboard
          </Typography>
          <Typography variant="body1" sx={styles.brandDescription}>
            Access your powerful admin panel with enhanced security and modern features.
            Manage your data efficiently with our intuitive interface.
          </Typography>

          {/* Feature highlights */}
          <Box sx={styles.featureList}>
            <Box sx={styles.featureItem}>
              <SecurityIcon sx={styles.featureIcon} />
              <Box sx={styles.featureTextContainer}>
                <Typography variant="subtitle1" sx={styles.featureTitle}>
                  Enhanced Security
                </Typography>
                <Typography variant="body2" sx={styles.featureDescription}>
                  Industry-standard encryption and protection
                </Typography>
              </Box>
            </Box>
            <Box sx={styles.featureItem}>
              <SpeedIcon sx={styles.featureIcon} />
              <Box sx={styles.featureTextContainer}>
                <Typography variant="subtitle1" sx={styles.featureTitle}>
                  Lightning Fast
                </Typography>
                <Typography variant="body2" sx={styles.featureDescription}>
                  Optimized performance for seamless experience
                </Typography>
              </Box>
            </Box>
            <Box sx={styles.featureItem}>
              <VerifiedUserIcon sx={styles.featureIcon} />
              <Box sx={styles.featureTextContainer}>
                <Typography variant="subtitle1" sx={styles.featureTitle}>
                  Trusted Platform
                </Typography>
                <Typography variant="body2" sx={styles.featureDescription}>
                  Reliable and secure data management
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Right Side - Login Form */}
      <Box sx={styles.formContainer}>
        <Box sx={styles.formCard}>
          <Box sx={styles.formHeader}>
            <Typography variant="h4" component="h1" sx={styles.formTitle}>
              Admin Login
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={styles.formSubtitle}>
              Enter your credentials to access the dashboard
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={styles.alertBox}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Username"
              variant="outlined"
              margin="normal"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              sx={styles.inputField}
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              variant="outlined"
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              sx={styles.passwordField}
            />
            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              sx={styles.submitButton}
            >
              Login
            </Button>
          </form>

      
        </Box>
      </Box>
    </Box>
  );
};

export default Login;
