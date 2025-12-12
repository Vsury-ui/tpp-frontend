import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface BasicInfoData {
  insuredName: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  contactDetails: string;
  maritalStatus: string;
  addressType: string;
  fullAddress: string;
  pincode: string;
  loanAmount: string | number;
  loanTenure: string | number;
  riskCommencementDate: string;
  coverType: string;
  benefitOption: string;
}

export interface FormData {
  basicInfo: BasicInfoData;
  // Add more steps here as needed
}

export interface JourneyState {
  currentStep: number;
  loanId: string;
  borrowerType: string;
  formData: FormData;
  isJourneyActive: boolean;
  isLoading: boolean;
  error: string | null;
}

// Mock API data - Replace with actual API call later
const MOCK_USER_DATA: Record<string, BasicInfoData> = {
  LN1001: {
    insuredName: "John Michael Doe",
    dateOfBirth: "1990-05-15",
    gender: "Male",
    email: "john.doe@example.com",
    contactDetails: "9876543210",
    maritalStatus: "Married",
    addressType: "Residential",
    fullAddress: "123 Main Street, Apartment 4B, Springfield, Illinois, 62701",
    pincode: "400001",
    loanAmount: 500000,
    loanTenure: 15,
    riskCommencementDate: "2026-01-15",
    coverType: "Reducing",
    benefitOption: "Death+ACI",
  },
  LN1002: {
    insuredName: "Jane Elizabeth Smith",
    dateOfBirth: "1992-08-20",
    gender: "Female",
    email: "jane.smith@example.com",
    contactDetails: "9876543211",
    maritalStatus: "Single",
    addressType: "Permanent",
    fullAddress: "456 Oak Avenue, Suite 12, Riverside, California, 92501",
    pincode: "110001",
    loanAmount: 750000,
    loanTenure: 20,
    riskCommencementDate: "2025-02-01",
    coverType: "Level",
    benefitOption: "Death",
  },
  LN1003: {
    insuredName: "Robert James Johnson",
    dateOfBirth: "1988-03-10",
    gender: "Male",
    email: "robert.j@example.com",
    contactDetails: "9876543212",
    maritalStatus: "Married",
    addressType: "Commercial",
    fullAddress: "789 Business Park, Floor 3, Tech Hub, Bangalore, Karnataka, 560001",
    pincode: "560001",
    loanAmount: 1000000,
    loanTenure: 25,
    riskCommencementDate: "2025-01-20",
    coverType: "Reducing",
    benefitOption: "Death+ATPD",
  },
};

// Async thunk to fetch user data by loan ID
export const fetchUserData = createAsyncThunk<
  BasicInfoData,
  string,
  { rejectValue: string }
>(
  "journey/fetchUserData",
  async (loanId: string, { rejectWithValue }) => {
    try {
      // Simulate API call with delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      const userData = MOCK_USER_DATA[loanId];
      
      if (!userData) {
        throw new Error("User data not found for this loan ID");
      }
      
      return userData;
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

const initialState: JourneyState = {
  currentStep: 0,
  loanId: "",
  borrowerType: "",
  formData: {
    basicInfo: {
      insuredName: "",
      dateOfBirth: "",
      gender: "",
      email: "",
      contactDetails: "",
      maritalStatus: "",
      addressType: "",
      fullAddress: "",
      pincode: "",
      loanAmount: "",
      loanTenure: "",
      riskCommencementDate: "",
      coverType: "",
      benefitOption: "",
    },
    // Add more steps here as needed
  },
  isJourneyActive: false,
  isLoading: false,
  error: null,
};

const journeySlice = createSlice({
  name: "journey",
  initialState,
  reducers: {
    startJourney: (state, action: PayloadAction<{ loanId: string; borrowerType: string }>) => {
      state.isJourneyActive = true;
      state.loanId = action.payload.loanId;
      state.borrowerType = action.payload.borrowerType;
      state.currentStep = 0;
    },
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    nextStep: (state) => {
      state.currentStep += 1;
    },
    previousStep: (state) => {
      if (state.currentStep > 0) {
        state.currentStep -= 1;
      }
    },
    updateBasicInfo: (state, action: PayloadAction<Partial<BasicInfoData>>) => {
      state.formData.basicInfo = {
        ...state.formData.basicInfo,
        ...action.payload,
      };
    },
    resetJourney: () => {
      return initialState;
    },
    completeJourney: (state) => {
      state.isJourneyActive = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.formData.basicInfo = action.payload;
      })
      .addCase(fetchUserData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to fetch user data";
      });
  },
});

export const {
  startJourney,
  setCurrentStep,
  nextStep,
  previousStep,
  updateBasicInfo,
  resetJourney,
  completeJourney,
} = journeySlice.actions;

export default journeySlice.reducer;
