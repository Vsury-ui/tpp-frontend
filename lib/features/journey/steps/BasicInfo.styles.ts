const styles = {
  container: {
    width: "100%",
    maxWidth: "100%",
    margin: "0 auto",
  },

  header: {
    mb: { xs: 3, md: 5 },
    pb: { xs: 2, md: 3 },
    borderBottom: "2px solid #e2e8f0",
    textAlign: { xs: "left", sm: "left" },
  },

  title: {
    fontWeight: 600,
    fontSize: { xs: "1rem", sm: "1.75rem", md: "2rem" },
    color: "#1e293b",
    mb: 1,
    letterSpacing: "-0.02em",
  },

  subtitle: {
    color: "#64748b",
    fontSize: { xs: "0.9rem", sm: "1rem" },
    lineHeight: 1.6,
    fontWeight: 400,
    maxWidth: "800px",
  },

  formContainer: {
    mt: { xs: 2, md: 3 },
  },

  section: {
    mb: { xs: 4, md: 5 },
    pb: { xs: 3, md: 4 },
    borderBottom: "1px solid #f1f5f9",
    "&:last-child": {
      borderBottom: "none",
      mb: 0,
      pb: 0,
    },
  },

  sectionTitle: {
    fontWeight: 600,
    fontSize: { xs: "1.1rem", sm: "1.25rem" },
    color: "#334155",
    mb: { xs: 2, md: 3 },
    position: "relative",
    paddingLeft: "12px",
    "&::before": {
      content: '""',
      position: "absolute",
      left: 0,
      top: "50%",
      transform: "translateY(-50%)",
      width: "4px",
      height: "20px",
      backgroundColor: "#667eea",
      borderRadius: "2px",
    },
  },
};

export default styles;
