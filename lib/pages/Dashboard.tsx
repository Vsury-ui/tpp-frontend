"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Paper,
  IconButton,
  Dialog,
  DialogContent,
  DialogActions,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  FormLabel,
} from "@mui/material";
import { Logout, Close } from "@mui/icons-material";
import { logout } from "@/lib/features/auth/authSlice";
import { startJourney, fetchUserData } from "@/lib/features/journey/journeySlice";
import DataTable from "@/components/DataTable";
import Filters from "@/components/Filters";
import styles from "./Dashboard.styles";

const Dashboard = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  
  // Modal state
  const [openModal, setOpenModal] = useState(false);
  const [loanId, setLoanId] = useState("");
  const [borrowerType, setBorrowerType] = useState("");

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  const handleStartJourney = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setLoanId("");
    setBorrowerType("");
  };

  const handleSubmit = async () => {
    // Dispatch start journey action
    dispatch(startJourney({ loanId, borrowerType }));
    
    // Fetch user data based on loan ID
    await dispatch(fetchUserData(loanId));
    
    handleCloseModal();
    // Navigate to journey page
    router.push("/journey");
  };

  const isFormValid = loanId.trim() !== "" && borrowerType !== "";

  return (
    <Box sx={styles.pageContainer}>
      {/* AppBar Header */}
      <AppBar position="sticky" sx={styles.appBar}>
        <Toolbar sx={styles.toolbar}>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, ...styles.headerTitle }}>
            Sales Dashboard
          </Typography>
          <Typography variant="body2" sx={styles.welcomeText}>
            Welcome, {user?.username || "samir"}
          </Typography>
          <IconButton sx={styles.logoutButton} onClick={handleLogout} title="Logout">
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={styles.mainContainer}>
        {/* Section Header */}
        <Box sx={styles.sectionHeader}>
          <Box sx={styles.titleContainer}>
            <Typography variant="h4" component="h1" sx={styles.pageTitle}>
               Value Added Services
            </Typography>
            <Typography variant="body2" sx={styles.pageSubtitle}>
              Manage and track all Value Added Services
            </Typography>
          </Box>
          <Button
            variant="contained"
            size="large"
            onClick={handleStartJourney}
            sx={styles.startJourneyButton}
          >
            NEW JOURNEY
          </Button>
        </Box>

        {/* Filters and Table */}
        <Paper elevation={0} sx={styles.mainPaper}>
          <Filters />
          <DataTable />
        </Paper>
      </Container>

      {/* Start Journey Modal */}
      <Dialog
        open={openModal}
        onClose={handleCloseModal}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: styles.modalPaper,
        }}
      >
        {/* Close Button */}
        <IconButton
          onClick={handleCloseModal}
          sx={styles.modalCloseButton}
        >
          <Close />
        </IconButton>

        <DialogContent sx={styles.modalContent}>
          {/* Modal Title */}
          <Typography variant="h5" sx={styles.modalTitle}>
            Start New Journey
          </Typography>
          <Typography variant="body2" sx={styles.modalSubtitle}>
            Enter loan details to begin the application journey
          </Typography>

          {/* Loan ID Input */}
          <TextField
            fullWidth
            label="Loan ID"
            placeholder="Enter Loan ID"
            variant="outlined"
            value={loanId}
            onChange={(e) => setLoanId(e.target.value)}
            required
            sx={styles.modalTextField}
          />

          {/* Borrower Type Radio */}
          <FormControl component="fieldset" sx={styles.modalFormControl} required>
            <FormLabel component="legend" sx={styles.modalFormLabel}>
              Borrower Type
            </FormLabel>
            <RadioGroup
              value={borrowerType}
              onChange={(e) => setBorrowerType(e.target.value)}
              sx={styles.modalRadioGroup}
            >
              <FormControlLabel
                value="Borrower"
                control={<Radio sx={styles.modalRadio} />}
                label="Borrower"
                sx={styles.modalRadioLabel}
              />
              <FormControlLabel
                value="Co-Borrower"
                control={<Radio sx={styles.modalRadio} />}
                label="Co-Borrower"
                sx={styles.modalRadioLabel}
              />
            </RadioGroup>
          </FormControl>
        </DialogContent>

        {/* Submit Button */}
        <DialogActions sx={styles.modalActions}>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!isFormValid}
            sx={{
              ...styles.modalSubmitButton,
              ...(!isFormValid && styles.modalSubmitButtonDisabled),
            }}
          >
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
