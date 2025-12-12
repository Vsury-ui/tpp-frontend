import * as yup from "yup";

export const basicInfoSchema = yup.object().shape({
  // Personal Information
  insuredName: yup
    .string()
    .required("Insured name is required")
    .min(2, "Insured name must be at least 2 characters")
    .max(100, "Insured name must not exceed 100 characters")
    .matches(/^[a-zA-Z\s]+$/, "Insured name can only contain letters"),
  
  dateOfBirth: yup
    .string()
    .required("Date of birth is required")
    .test("age", "You must be at least 18 years old", function(value) {
      if (!value) return false;
      const today = new Date();
      const birthDate = new Date(value);
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        return age - 1 >= 18;
      }
      return age >= 18;
    }),
  
  gender: yup
    .string()
    .required("Gender is required")
    .oneOf(["Male", "Female", "Other"], "Please select a valid gender"),
  
  // Contact Information
  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email address")
    .max(100, "Email must not exceed 100 characters"),
  
  contactDetails: yup
    .string()
    .required("Contact number is required")
    .matches(/^[0-9]{10}$/, "Contact number must be exactly 10 digits"),
  
  maritalStatus: yup
    .string()
    .required("Marital status is required")
    .oneOf(["Single", "Married", "Divorced", "Widowed"], "Please select a valid marital status"),
  
  // Address Information
  addressType: yup
    .string()
    .required("Address type is required")
    .oneOf(["Residential", "Commercial", "Permanent"], "Please select a valid address type"),
  
  fullAddress: yup
    .string()
    .required("Full address is required")
    .min(10, "Address must be at least 10 characters")
    .max(200, "Address must not exceed 200 characters"),
  
  pincode: yup
    .string()
    .required("Pincode is required")
    .matches(/^[0-9]{6}$/, "Pincode must be exactly 6 digits"),
  
  // Loan Information
  loanAmount: yup
    .number()
    .required("Loan amount is required")
    .positive("Loan amount must be positive")
    .min(10000, "Loan amount must be at least ₹10,000")
    .max(10000000, "Loan amount must not exceed ₹1,00,00,000")
    .typeError("Loan amount must be a valid number"),
  
  loanTenure: yup
    .number()
    .required("Loan tenure is required")
    .positive("Loan tenure must be positive")
    .min(1, "Loan tenure must be at least 1 year")
    .max(30, "Loan tenure must not exceed 30 years")
    .integer("Loan tenure must be a whole number")
    .typeError("Loan tenure must be a valid number"),
  
  riskCommencementDate: yup
    .string()
    .required("Risk commencement date is required")
    .test("futureDate", "Risk commencement date must be today or in the future", function(value) {
      if (!value) return false;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selectedDate = new Date(value);
      return selectedDate >= today;
    }),
  
  // Insurance Coverage
  coverType: yup
    .string()
    .required("Cover type is required")
    .oneOf(["Reducing", "Level"], "Please select a valid cover type"),
  
  benefitOption: yup
    .string()
    .required("Benefit option is required")
    .oneOf(["Death", "Death+ACI", "Death+ATPD"], "Please select a valid benefit option"),
});
