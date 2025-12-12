"use client";

import { useEffect } from "react";
import { useNavigate } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  Box,
  Container,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  AppBar,
  Toolbar,
  IconButton,
} from "@mui/material";
import { ArrowBack, ArrowForward } from "@mui/icons-material";
import { previousStep, resetJourney } from "../journeySlice";
import BasicInfo from "../steps/BasicInfo";
import AddressDetails from "../steps/AddressDetails";
import { useJourneyForm } from "../hooks/useJourneyForm";
import { useDynamicJourneyForm } from "../hooks/useDynamicJourneyForm";
import { basicInfoSchema } from "../schemas/basicInfoSchema";
import styles from "./StepperForm.styles";

const STEPS = ["Basic Information", "Address Details", "Employment Info", "Review"];

const StepperForm = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { currentStep, loanId, borrowerType, isJourneyActive } = useAppSelector(
    (state) => state.journey
  );

  // Get form state based on current step
  const basicInfoForm = useJourneyForm(basicInfoSchema, "basicInfo");
  const addressDetailsForm = useDynamicJourneyForm("addressDetails");

  // Determine which form to use based on current step
  let currentForm;
  switch (currentStep) {
    case 0:
      currentForm = basicInfoForm;
      break;
    case 1:
      currentForm = addressDetailsForm;
      break;
    default:
      currentForm = { handleSubmit: (e) => { e.preventDefault(); }, isValid: true };
  }

  const { handleSubmit, isValid } = currentForm;

  // Debug: Log validation state
  useEffect(() => {
    console.log('Current Step:', currentStep);
    console.log('Is Valid:', isValid);
    console.log('Form State:', currentForm);
  }, [currentStep, isValid, currentForm]);

  // Redirect if journey is not active
  useEffect(() => {
    if (!isJourneyActive) {
      router.push("/dashboard");
    }
  }, [isJourneyActive, navigate]);

  const handleBack = () => {
    if (currentStep === 0) {
      // Go back to dashboard
      if (window.confirm("Are you sure you want to exit? Your progress will be saved.")) {
        router.push("/dashboard");
      }
    } else {
      dispatch(previousStep());
    }
  };

  const handleCancel = () => {
    if (window.confirm("Are you sure you want to cancel? All progress will be lost.")) {
      dispatch(resetJourney());
      router.push("/dashboard");
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <BasicInfo />;
      case 1:
        return <AddressDetails />;
      case 2:
        return (
          <Box sx={{ py: 4, textAlign: "center" }}>
            <Typography variant="h6">Employment Info Step</Typography>
            <Typography variant="body2" color="text.secondary">
              Coming soon...
            </Typography>
          </Box>
        );
      case 3:
        return (
          <Box sx={{ py: 4, textAlign: "center" }}>
            <Typography variant="h6">Review Step</Typography>
            <Typography variant="body2" color="text.secondary">
              Coming soon...
            </Typography>
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={styles.pageContainer}>
      {/* Header */}
      <AppBar position="sticky" sx={styles.appBar}>
        <Toolbar sx={styles.toolbar}>
          <Typography variant="h6" sx={styles.headerTitle}>
            Loan Application Journey
          </Typography>
          <Box sx={styles.headerInfo}>
            <Typography variant="body2" sx={styles.loanInfo}>
              Loan ID: <strong>{loanId}</strong>
            </Typography>
            <Typography variant="body2" sx={styles.loanInfo}>
              Type: <strong>{borrowerType}</strong>
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="lg" sx={styles.mainContainer}>
        {/* Stepper */}
        <Paper elevation={0} sx={styles.stepperPaper}>
          <Stepper activeStep={currentStep} alternativeLabel>
            {STEPS.map((label) => (
              <Step key={label}>
                <StepLabel sx={styles.stepLabel}>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>

        {/* Form Content */}
        <Paper elevation={0} sx={styles.formPaper}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Scrollable Form Content */}
            <Box sx={styles.formContent}>
              {renderStepContent()}
            </Box>

            {/* Navigation Buttons */}
            <Box sx={styles.buttonContainer}>
              <Box sx={styles.leftButtons}>
                <Button
                  variant="outlined"
                  startIcon={<ArrowBack />}
                  onClick={handleBack}
                  sx={styles.backButton}
                >
                  {currentStep === 0 ? "Back to Dashboard" : "Previous"}
                </Button>
                <Button
                  variant="text"
                  onClick={handleCancel}
                  sx={styles.cancelButton}
                >
                  Cancel
                </Button>
              </Box>

              <Button
                type="submit"
                variant="contained"
                endIcon={<ArrowForward />}
                disabled={!isValid}
                sx={{
                  ...styles.nextButton,
                  ...(!isValid && styles.nextButtonDisabled),
                }}
              >
                {currentStep === STEPS.length - 1 ? "Submit" : "Next"}
              </Button>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default StepperForm;
