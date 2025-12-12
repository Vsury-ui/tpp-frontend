"use client";

import { useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  AppBar,
  Toolbar,
  Alert,
  Divider,
} from "@mui/material";
import { ArrowBack, CheckCircle } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import DynamicForm from "../forms/DynamicForm/DynamicForm";

/**
 * Example page demonstrating the DynamicForm component
 * Shows how to integrate the dynamic form in a standalone page
 */
const DynamicFormExample = () => {
  const router = useRouter();
  const [submittedData, setSubmittedData] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFormSubmit = (data) => {
    console.log("=== Dynamic Form Submitted ===");
    console.log("Submitted Data:", data);
    console.log("===============================");

    setSubmittedData(data);
    setShowSuccess(true);

    // Hide success message after 5 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  const handleBack = () => {
    router.push("/dashboard");
  };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f7fa" }}>
      {/* Header */}
      <AppBar
        position="sticky"
        sx={{
          backgroundColor: "white",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Toolbar>
          <Button
            startIcon={<ArrowBack />}
            onClick={handleBack}
            sx={{
              color: "#374151",
              textTransform: "none",
              fontWeight: 600,
              "&:hover": {
                backgroundColor: "#f3f4f6",
              },
            }}
          >
            Back to Dashboard
          </Button>
          <Box sx={{ flexGrow: 1 }} />
          <Typography
            variant="h6"
            sx={{ fontWeight: 600, color: "#374151" }}
          >
            Dynamic Form Example
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Success Alert */}
        {showSuccess && (
          <Alert
            severity="success"
            icon={<CheckCircle />}
            sx={{
              mb: 3,
              borderRadius: 2,
              "& .MuiAlert-message": {
                fontWeight: 500,
              },
            }}
          >
            Form submitted successfully! Check the console for details.
          </Alert>
        )}

        {/* Info Section */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 2,
            border: "1px solid #e5e7eb",
          }}
        >
          <Typography
            variant="h5"
            sx={{ fontWeight: 600, color: "#374151", mb: 2 }}
          >
            Dynamic Form Rendering Demo
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            This form is rendered dynamically based on field configurations
            fetched from the API. The form includes:
          </Typography>
          <Box component="ul" sx={{ pl: 3, color: "text.secondary" }}>
            <li>Dynamic Yup validation schema generation</li>
            <li>Support for text, number, select, and date fields</li>
            <li>Real-time validation with error messages</li>
            <li>Default values and initial data support</li>
            <li>Integration with React Hook Form</li>
          </Box>
        </Paper>

        {/* Dynamic Form */}
        <Paper
          elevation={0}
          sx={{
            borderRadius: 2,
            border: "1px solid #e5e7eb",
            overflow: "hidden",
          }}
        >
          <DynamicForm onSubmit={handleFormSubmit} />

          {/* Form Actions */}
          <Box
            sx={{
              p: 3,
              backgroundColor: "#f9fafb",
              borderTop: "1px solid #e5e7eb",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#667eea",
                color: "white",
                textTransform: "none",
                fontWeight: 600,
                px: 4,
                py: 1.5,
                borderRadius: 2,
                boxShadow: "0 4px 6px rgba(102, 126, 234, 0.25)",
                "&:hover": {
                  backgroundColor: "#5568d3",
                  boxShadow: "0 6px 12px rgba(102, 126, 234, 0.35)",
                },
              }}
              form="dynamic-form"
            >
              Submit Form
            </Button>
          </Box>
        </Paper>

        {/* Submitted Data Display */}
        {submittedData && (
          <Paper
            elevation={0}
            sx={{
              mt: 3,
              p: 3,
              borderRadius: 2,
              border: "1px solid #e5e7eb",
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#374151", mb: 2 }}
            >
              Last Submitted Data
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Box
              component="pre"
              sx={{
                backgroundColor: "#f9fafb",
                p: 2,
                borderRadius: 1,
                overflow: "auto",
                fontSize: "0.875rem",
                fontFamily: "monospace",
              }}
            >
              {JSON.stringify(submittedData, null, 2)}
            </Box>
          </Paper>
        )}
      </Container>
    </Box>
  );
};

export default DynamicFormExample;
