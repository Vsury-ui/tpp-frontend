// Login Page Styles
const styles = {
  // Container Styles
  pageContainer: {
    minHeight: "100vh",
    width: "100%",
    margin: 0,
    padding: 0,
    display: "flex",
  },

  // Left Side - Brand Section
  brandContainer: {
    width: "50%",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: { xs: "none", md: "flex" },
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: 6,
    color: "white",
    position: "relative",
    overflow: "hidden",
  },

  decorativeCircleLarge: {
    position: "absolute",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.1)",
    top: "-100px",
    left: "-100px",
  },

  decorativeCircleSmall: {
    position: "absolute",
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.1)",
    bottom: "-50px",
    right: "-50px",
  },

  brandContent: {
    zIndex: 1,
    textAlign: "center",
    maxWidth: "500px",
  },

  brandIcon: {
    fontSize: 80,
    marginBottom: 3,
    opacity: 0.9,
  },

  brandTitle: {
    fontWeight: 700,
    marginBottom: 2,
  },

  brandSubtitle: {
    marginBottom: 4,
    opacity: 0.9,
    fontWeight: 300,
  },

  brandDescription: {
    marginBottom: 6,
    opacity: 0.85,
    lineHeight: 1.8,
  },

  // Feature Highlights
  featureList: {
    display: "flex",
    flexDirection: "column",
    gap: 3,
    marginTop: 4,
  },

  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: 2,
  },

  featureIcon: {
    fontSize: 32,
  },

  featureTextContainer: {
    textAlign: "left",
  },

  featureTitle: {
    fontWeight: 600,
  },

  featureDescription: {
    opacity: 0.8,
  },

  // Right Side - Form Section
  formContainer: {
    width: { xs: "100%", md: "50%" },
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: { xs: 3, sm: 6, md: 8 },
    backgroundColor: "#f8f9fa",
  },

  formCard: {
    maxWidth: "480px",
    width: "100%",
    margin: "0 auto",
    backgroundColor: "white",
    borderRadius: 3,
    padding: { xs: 3, sm: 5 },
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05), 0 10px 15px rgba(0, 0, 0, 0.1)",
  },

  formHeader: {
    marginBottom: 4,
    textAlign: "center",
  },

  formTitle: {
    fontWeight: 700,
    marginBottom: 1.5,
    color: "#1a202c",
  },

  formSubtitle: {
    fontSize: "0.95rem",
  },

  // Form Elements
  alertBox: {
    marginBottom: 3,
  },

  inputField: {
    marginBottom: 2,
    "& .MuiOutlinedInput-root": {
      "&:hover fieldset": {
        borderColor: "#667eea",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#667eea",
      },
    },
  },

  passwordField: {
    marginBottom: 3,
    "& .MuiOutlinedInput-root": {
      "&:hover fieldset": {
        borderColor: "#667eea",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#667eea",
      },
    },
  },

  submitButton: {
    py: 1.75,
    textTransform: "none",
    fontSize: "1.05rem",
    fontWeight: 600,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
    "&:hover": {
      background: "linear-gradient(135deg, #5568d3 0%, #6a4094 100%)",
      boxShadow: "0 6px 20px rgba(102, 126, 234, 0.5)",
    },
  },

  // Footer
  formFooter: {
    marginTop: 3,
    textAlign: "center",
  },

  demoNotice: {
    color: "text.secondary",
    backgroundColor: "#f0f4ff",
    padding: "8px 16px",
    borderRadius: 2,
    display: "inline-block",
    fontSize: "0.85rem",
  },
};

export default styles;
