const styles = {
  pageContainer: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "linear-gradient(to bottom, #f8fafc 0%, #e2e8f0 100%)",
    overflow: "hidden",
  },

  // AppBar
  appBar: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    boxShadow: "0 4px 20px rgba(102, 126, 234, 0.25)",
  },

  toolbar: {
    py: 1.25,
    px: 3,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: "56px",
  },

  headerTitle: {
    fontWeight: 700,
    fontSize: { xs: "1rem", sm: "1.25rem" },
    letterSpacing: "0.5px",
  },

  headerInfo: {
    display: "flex",
    gap: 3,
    flexWrap: "wrap",
  },

  loanInfo: {
    fontSize: "0.85rem",
    "& strong": {
      fontWeight: 600,
    },
  },

  // Main Container
  mainContainer: {
    flex: 1,
    py: 1.5,
    maxWidth: "1200px !important",
    overflow: "auto",
    display: "flex",
    flexDirection: "column",
  },

  // Stepper Paper
  stepperPaper: {
    px: { xs: 2, sm: 4, md: 6 },
    py: 1.5,
    mb: 1.5,
    backgroundColor: "white",
    borderRadius: 3,
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
  },

  stepLabel: {
    "& .MuiStepLabel-label": {
      fontWeight: 500,
      fontSize: "0.8rem",
      mt: 0.5,
      "&.Mui-active": {
        color: "#667eea",
        fontWeight: 700,
      },
      "&.Mui-completed": {
        color: "#10b981",
        fontWeight: 600,
      },
    },
    "& .MuiStepIcon-root": {
      fontSize: "1.5rem",
      color: "#cbd5e1",
      "&.Mui-active": {
        color: "#667eea",
        fontSize: "1.75rem",
      },
      "&.Mui-completed": {
        color: "#10b981",
      },
    },
    "& .MuiStepConnector-line": {
      borderColor: "#e2e8f0",
      borderTopWidth: 2,
    },
  },

  // Form Paper
  formPaper: {
    px: { xs: 3, sm: 4, md: 6 },
    py: { xs: 2.5, md: 3 },
    backgroundColor: "white",
    borderRadius: 3,
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    mb: 1.5,
  },

  // Form Content (scrollable)
  formContent: {
    flex: 1,
    overflow: "auto",
    pr: 1,
  },

  // Button Container (Fixed at bottom)
  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    pt: 2,
    pb: 2,
    mt: 0,
    borderTop: "2px solid #e2e8f0",
    flexWrap: { xs: "wrap", sm: "nowrap" },
    gap: 2,
    backgroundColor: "white",
    flexShrink: 0,
  },

  leftButtons: {
    display: "flex",
    gap: 2,
    flexWrap: "wrap",
  },

  backButton: {
    px: 3,
    py: 1.25,
    textTransform: "none",
    fontWeight: 600,
    borderRadius: 2,
    borderColor: "#cbd5e1",
    color: "#64748b",
    "&:hover": {
      borderColor: "#667eea",
      backgroundColor: "rgba(102, 126, 234, 0.05)",
    },
  },

  cancelButton: {
    px: 3,
    py: 1.25,
    textTransform: "none",
    fontWeight: 600,
    borderRadius: 2,
    color: "#ef4444",
    "&:hover": {
      backgroundColor: "rgba(239, 68, 68, 0.05)",
    },
  },

  nextButton: {
    px: 4,
    py: 1.25,
    textTransform: "none",
    fontWeight: 600,
    fontSize: "1rem",
    borderRadius: 2,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
    transition: "all 0.3s ease",
    "&:hover": {
      background: "linear-gradient(135deg, #5568d3 0%, #6a4094 100%)",
      boxShadow: "0 6px 16px rgba(102, 126, 234, 0.4)",
      transform: "translateY(-1px)",
    },
  },

  nextButtonDisabled: {
    background: "#e2e8f0 !important",
    color: "#94a3b8 !important",
    boxShadow: "none !important",
    cursor: "not-allowed",
    transform: "none !important",
  },
};

export default styles;
