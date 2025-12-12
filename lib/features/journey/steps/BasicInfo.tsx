"use client";

import { Box, Typography, Grid, CircularProgress } from "@mui/material";
import { useAppSelector } from "@/lib/store/hooks";
import CustomTextField from "@/components/common/CustomTextField";
import CustomRadio from "@/components/common/CustomRadio";
import CustomSelect from "@/components/common/CustomSelect";
import { useJourneyForm } from "../hooks/useJourneyForm";
import { basicInfoSchema } from "../schemas/basicInfoSchema";
import styles from "./BasicInfo.styles";

const GENDER_OPTIONS = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
];

const MARITAL_STATUS_OPTIONS = [
  { value: "Single", label: "Single" },
  { value: "Married", label: "Married" },
  { value: "Divorced", label: "Divorced" },
  { value: "Widowed", label: "Widowed" },
];

const ADDRESS_TYPE_OPTIONS = [
  { value: "Residential", label: "Residential" },
  { value: "Commercial", label: "Commercial" },
  { value: "Permanent", label: "Permanent" },
];

const COVER_TYPE_OPTIONS = [
  { value: "Reducing", label: "Reducing" },
  { value: "Level", label: "Level" },
];

const BENEFIT_OPTIONS = [
  { value: "Death", label: "Death" },
  { value: "Death+ACI", label: "Death + ACI" },
  { value: "Death+ATPD", label: "Death + ATPD" },
];

const BasicInfo = () => {
  const { control, isLoading } = useJourneyForm(basicInfoSchema, "basicInfo");
  const formData = useAppSelector((state) => state.journey.formData.basicInfo);
  
  // Check if data is fetched (fields should be disabled)
  const isDataFetched = formData && formData.insuredName && formData.insuredName !== "";

  if (isLoading) {
    return (
      <Box sx={{ ...styles.container, display: "flex", justifyContent: "center", alignItems: "center", minHeight: 300 }}>
        <Box sx={{ textAlign: "center" }}>
          <CircularProgress size={40} sx={{ color: "#667eea", mb: 2 }} />
          <Typography variant="body1" color="text.secondary">
            Loading your information...
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={styles.container}>

      <Box sx={styles.formContainer}>
        {/* Personal Information Section */}
        <Box sx={styles.section}>
          <Typography variant="h6" sx={styles.sectionTitle}>
            Personal Information
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <CustomTextField
                name="insuredName"
                control={control}
                label="Insured Name"
                placeholder="Enter full name as per ID proof"
                required
                disabled={isDataFetched}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <CustomTextField
                name="dateOfBirth"
                control={control}
                label="Date of Birth"
                type="date"
                required
                disabled={isDataFetched}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <CustomRadio
                name="gender"
                control={control}
                label="Gender"
                options={GENDER_OPTIONS}
                required
                disabled={isDataFetched}
                row
              />
            </Grid>
          </Grid>
        </Box>

        {/* Contact Information Section */}
        <Box sx={styles.section}>
          <Typography variant="h6" sx={styles.sectionTitle}>
            Contact Information
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={4}>
              <CustomTextField
                name="email"
                control={control}
                label="Email Address"
                placeholder="Enter your email address"
                type="email"
                required
                disabled={isDataFetched}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <CustomTextField
                name="contactDetails"
                control={control}
                label="Contact Number"
                placeholder="Enter 10-digit mobile number"
                type="tel"
                required
                disabled={isDataFetched}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <CustomSelect
                name="maritalStatus"
                control={control}
                label="Marital Status"
                options={MARITAL_STATUS_OPTIONS}
                required
                disabled={isDataFetched}
    fullWidth
              />
            </Grid>
          </Grid>
        </Box>

        {/* Address Information Section */}
        <Box sx={styles.section}>
          <Typography variant="h6" sx={styles.sectionTitle}>
            Address Information
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                name="addressType"
                control={control}
                label="Address Type"
                options={ADDRESS_TYPE_OPTIONS}
                required
                disabled={isDataFetched}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <CustomTextField
                name="pincode"
                control={control}
                label="Pincode"
                placeholder="Enter 6-digit pincode"
                type="tel"
                required
                disabled={isDataFetched}
              />
            </Grid>

            <Grid item xs={12} sm={12} sx={{width:"400px"}}>
              <CustomTextField
                name="fullAddress"
                control={control}
                label="Full Address"
                placeholder="Enter complete address with house no, street, area, city, state"
                required
                disabled={isDataFetched}
                multiline
                rows={3}
                fullWidth
              />
            </Grid>
          </Grid>
        </Box>

        {/* Loan Information Section */}
        <Box sx={styles.section}>
          <Typography variant="h6" sx={styles.sectionTitle}>
            Loan Information
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <CustomTextField
                name="loanAmount"
                control={control}
                label="Loan Amount (₹)"
                placeholder="Enter loan amount"
                type="number"
                required
                disabled={isDataFetched}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <CustomTextField
                name="loanTenure"
                control={control}
                label="Loan Tenure (Years)"
                placeholder="Enter tenure in years"
                type="number"
                required
                disabled={isDataFetched}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <CustomTextField
                name="riskCommencementDate"
                control={control}
                label="Risk Commencement Date"
                type="date"
                required
                disabled={isDataFetched}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Insurance Coverage Section */}
        <Box sx={styles.section}>
          <Typography variant="h6" sx={styles.sectionTitle}>
            Insurance Coverage Details
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                name="coverType"
                control={control}
                label="Cover Type"
                options={COVER_TYPE_OPTIONS}
                required
                disabled={isDataFetched}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <CustomSelect
                name="benefitOption"
                control={control}
                label="Select Benefit Option"
                options={BENEFIT_OPTIONS}
                required
                disabled={isDataFetched}
              />
            </Grid>
          </Grid>
       
      </Box>
      </Box>
    </Box>
  );
};

export default BasicInfo;
