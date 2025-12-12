// Dashboard Page Styles
const styles = {
  // Page Container
  pageContainer: {
    minHeight: "100vh",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "linear-gradient(to bottom, #f8fafc 0%, #e2e8f0 100%)",
    overflow: "hidden",
  },

  // AppBar Header
  appBar: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    boxShadow: "0 4px 20px rgba(102, 126, 234, 0.25)",
    position: "sticky",
    top: 0,
    zIndex: 1100,
  },

  toolbar: {
    py: 2,
    px: 3,
  },

  headerTitle: {
    fontWeight: 700,
    fontSize: { xs: "1.25rem", sm: "1.5rem" },
    letterSpacing: "0.5px",
  },

  welcomeText: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    mr: 2,
    fontSize: "0.95rem",
    fontWeight: 500,
  },

  logoutButton: {
    color: "white",
    "&:hover": {
      backgroundColor: "rgba(255, 255, 255, 0.1)",
    },
  },

  // Main Content
  mainContainer: {
    py: 3,
    pb: 5,
    flex: 1,
    // overflow: "auto",
    height: "100%",
  },

  // Section Header
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mb: 3,
    flexWrap: { xs: "wrap", md: "nowrap" },
    gap: 2,
    position: "sticky",
    top: 0,
    zIndex: 10,
    backgroundColor: "#f8fafc",
    mx: -3,
    px: 3,
  },

  titleContainer: {
    flex: 1,
  },

  pageTitle: {
    fontWeight: 800,
    fontSize: { xs: "1.75rem", sm: "2.125rem" },
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    mb: 0.5,
    letterSpacing: "-0.5px",
  },

  pageSubtitle: {
    fontSize: "1rem",
    color: "text.secondary",
    fontWeight: 400,
  },

  startJourneyButton: {
    px: 4,
    py: 1.5,
    textTransform: "none",
    fontSize: "1rem",
    fontWeight: 600,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
    borderRadius: 2,
    transition: "all 0.3s ease",
    "&:hover": {
      background: "linear-gradient(135deg, #5568d3 0%, #6a4094 100%)",
      boxShadow: "0 6px 20px rgba(102, 126, 234, 0.5)",
      transform: "translateY(-2px)",
    },
  },

  // Main Paper Card
  mainPaper: {
    borderRadius: 3,
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05), 0 10px 25px rgba(0, 0, 0, 0.08)",
    p: 3,
    backgroundColor: "white",
    transition: "box-shadow 0.3s ease",
    "&:hover": {
      boxShadow: "0 6px 10px rgba(0, 0, 0, 0.08), 0 15px 30px rgba(0, 0, 0, 0.12)",
    },
    overflow: "hidden",
  },

  // Filters Section
  filtersContainer: {
    display: "flex",
    gap: 3,
    mb: 3,
    flexWrap: { xs: "wrap", sm: "nowrap" },
  },

  searchField: {
    width: { xs: "100%", sm: "70%" },
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      backgroundColor: "#f8fafc",
      transition: "all 0.3s ease",
      "&:hover": {
        backgroundColor: "#f1f5f9",
        "& fieldset": {
          borderColor: "#667eea",
        },
      },
      "&.Mui-focused": {
        backgroundColor: "white",
        "& fieldset": {
          borderColor: "#667eea",
          borderWidth: 2,
        },
      },
    },
    "& .MuiInputLabel-root": {
      fontWeight: 500,
      "&.Mui-focused": {
        color: "#667eea",
      },
    },
  },

  filterSelect: {
    minWidth: { xs: "100%", sm: 250 },
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      backgroundColor: "#f8fafc",
      transition: "all 0.3s ease",
      "&:hover": {
        backgroundColor: "#f1f5f9",
        "& fieldset": {
          borderColor: "#667eea",
        },
      },
      "&.Mui-focused": {
        backgroundColor: "white",
        "& fieldset": {
          borderColor: "#667eea",
          borderWidth: 2,
        },
      },
    },
    "& .MuiInputLabel-root": {
      fontWeight: 500,
      "&.Mui-focused": {
        color: "#667eea",
      },
    },
  },

  // Data Table
  tableContainer: {
    height: "calc(100vh - 380px)",
    minHeight: 500,
    width: "100%",
    overflow: "auto",
  },

  dataGrid: {
    border: "none",
    "& .MuiDataGrid-main": {
      borderRadius: 2,
    },
    "& .MuiDataGrid-columnHeaders": {
      backgroundColor: "#f8fafc",
      borderRadius: "8px 8px 0 0",
      borderBottom: "2px solid #e2e8f0",
    },
    "& .MuiDataGrid-columnHeaderTitle": {
      fontWeight: 700,
      fontSize: "0.95rem",
      color: "#1e293b",
      letterSpacing: "0.3px",
    },
    "& .MuiDataGrid-cell": {
      borderBottom: "1px solid #f1f5f9",
      fontSize: "0.925rem",
      padding: "16px 12px",
      display: "flex",
      alignItems: "center",
      "&:focus": {
        outline: "none",
      },
    },
    "& .MuiDataGrid-row": {
      transition: "all 0.2s ease",
      "&:hover": {
        backgroundColor: "#f8fafc",
        transform: "scale(1.001)",
        boxShadow: "0 2px 8px rgba(102, 126, 234, 0.1)",
      },
    },
    "& .MuiDataGrid-footerContainer": {
      borderTop: "2px solid #e2e8f0",
      backgroundColor: "#f8fafc",
      borderRadius: "0 0 8px 8px",
      mt: 1,
    },
    "& .MuiTablePagination-root": {
      color: "#64748b",
    },
    "& .MuiDataGrid-virtualScroller": {
      marginTop: "0 !important",
    },
  },

  // Status Chip
  statusChip: {
    fontWeight: 600,
    fontSize: "0.8rem",
    letterSpacing: "0.3px",
    borderRadius: 2,
    px: 1.5,
    height: 28,
  },

  // Action Button in Table
  actionButton: {
    textTransform: "none",
    fontWeight: 600,
    fontSize: "0.875rem",
    borderRadius: 2,
    px: 2,
    py: 0.75,
    borderColor: "#667eea",
    color: "#667eea",
    transition: "all 0.2s ease",
    "&:hover": {
      borderColor: "#5568d3",
      backgroundColor: "rgba(102, 126, 234, 0.05)",
      transform: "translateY(-1px)",
      boxShadow: "0 2px 8px rgba(102, 126, 234, 0.2)",
    },
  },

  // Popover Styles
  popover: {
    "& .MuiPaper-root": {
      borderRadius: 3,
      boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
      mt: 1,
      overflow: "visible",
      "&::before": {
        content: '""',
        position: "absolute",
        top: -8,
        right: 16,
        width: 0,
        height: 0,
        borderLeft: "8px solid transparent",
        borderRight: "8px solid transparent",
        borderBottom: "8px solid white",
      },
    },
  },

  popoverContent: {
    p: 3,
    minWidth: 280,
    maxWidth: 360,
  },

  popoverHeader: {
    display: "flex",
    alignItems: "center",
    gap: 1.5,
    mb: 2,
    pb: 2,
    borderBottom: "2px solid #f1f5f9",
  },

  popoverIcon: {
    fontSize: 28,
    color: "#667eea",
  },

  popoverTitle: {
    fontWeight: 700,
    fontSize: "1.1rem",
    color: "#1e293b",
  },

  popoverDivider: {
    my: 2,
    borderColor: "#e2e8f0",
  },

  popoverInfoGrid: {
    display: "grid",
    gap: 2,
    mb: 3,
  },

  popoverInfoItem: {
    display: "flex",
    flexDirection: "column",
    gap: 0.5,
  },

  popoverLabel: {
    fontSize: "0.75rem",
    fontWeight: 600,
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },

  popoverValue: {
    fontSize: "0.95rem",
    fontWeight: 500,
    color: "#1e293b",
  },

  popoverActions: {
    display: "flex",
    gap: 2,
    mt: 3,
    pt: 2,
    borderTop: "1px solid #f1f5f9",
  },

  popoverActionButton: {
    flex: 1,
    textTransform: "none",
    fontWeight: 600,
    py: 1.25,
    borderRadius: 2,
    fontSize: "0.9rem",
  },

  popoverPrimaryButton: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
    "&:hover": {
      background: "linear-gradient(135deg, #5568d3 0%, #6a4094 100%)",
      boxShadow: "0 6px 16px rgba(102, 126, 234, 0.4)",
    },
  },

  popoverSecondaryButton: {
    borderColor: "#cbd5e1",
    color: "#64748b",
    "&:hover": {
      borderColor: "#94a3b8",
      backgroundColor: "#f8fafc",
    },
  },

  // Modal Styles
  modalPaper: {
    borderRadius: 3,
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
    maxWidth: "30%",
    minWidth: 400,
    position: "relative",
  },

  modalCloseButton: {
    position: "absolute",
    right: 16,
    top: 16,
    color: "#64748b",
    zIndex: 1,
    "&:hover": {
      backgroundColor: "rgba(100, 116, 139, 0.1)",
    },
  },

  modalContent: {
    pt: 5,
    pb: 3,
    px: 4,
  },

  modalTitle: {
    fontWeight: 700,
    fontSize: "1.5rem",
    color: "#1e293b",
    mb: 1,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },

  modalSubtitle: {
    color: "#64748b",
    mb: 4,
    fontSize: "0.95rem",
  },

  modalTextField: {
    mb: 3,
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      "&:hover fieldset": {
        borderColor: "#667eea",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#667eea",
        borderWidth: 2,
      },
    },
    "& .MuiInputLabel-root": {
      fontWeight: 500,
      "&.Mui-focused": {
        color: "#667eea",
      },
    },
  },

  modalFormControl: {
    width: "100%",
  },

  modalFormLabel: {
    fontWeight: 600,
    fontSize: "0.95rem",
    color: "#1e293b",
    mb: 1.5,
    "&.Mui-focused": {
      color: "#667eea",
    },
  },

  modalRadioGroup: {
    gap: 1,
  },

  modalRadioLabel: {
    border: "2px solid #e2e8f0",
    borderRadius: 2,
    py: 1,
    px: 2,
    mr: 0,
    ml: 0,
    transition: "all 0.2s ease",
    "&:hover": {
      borderColor: "#cbd5e1",
      backgroundColor: "#f8fafc",
    },
    "& .Mui-checked": {
      color: "#667eea",
    },
  },

  modalRadio: {
    "&.Mui-checked": {
      color: "#667eea",
    },
  },

  modalActions: {
    px: 4,
    pb: 3,
    pt: 2,
    justifyContent: "flex-end",
  },

  modalSubmitButton: {
    px: 4,
    py: 1.25,
    textTransform: "none",
    fontWeight: 600,
    fontSize: "1rem",
    borderRadius: 2,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
    minWidth: 120,
    transition: "all 0.3s ease",
    "&:hover": {
      background: "linear-gradient(135deg, #5568d3 0%, #6a4094 100%)",
      boxShadow: "0 6px 16px rgba(102, 126, 234, 0.4)",
      transform: "translateY(-1px)",
    },
  },

  modalSubmitButtonDisabled: {
    background: "#e2e8f0 !important",
    color: "#94a3b8 !important",
    boxShadow: "none !important",
    cursor: "not-allowed",
    transform: "none !important",
  },
};

export default styles;
