import { DynamicField } from "../../types/DynamicField";

// Mock dynamic fields data
const mockFieldsData: DynamicField[] = [
  { 
    name: "fullName", 
    type: "text", 
    label: "Full Name", 
    required: true, 
    defaultValue: "John Doe",
    placeholder: "Enter your full name"
  },
  { 
    name: "age", 
    type: "number", 
    label: "Age", 
    required: false,
    min: 18,
    max: 100,
    placeholder: "Enter your age"
  },
  {
    name: "addressType",
    type: "select",
    label: "Address Type",
    required: true,
    options: ["Home", "Office", "Temporary", "Permanent"]
  },
  { 
    name: "dob", 
    type: "date", 
    label: "Date of Birth", 
    required: false 
  },
  { 
    name: "fullName2", 
    type: "text", 
    label: "Full Name", 
    required: true, 
    defaultValue: "John Doe",
    placeholder: "Enter your full name"
  },
  { 
    name: "age2", 
    type: "number", 
    label: "Age", 
    required: false,
    min: 18,
    max: 100,
    placeholder: "Enter your age"
  },
  {
    name: "addressType2",
    type: "select",
    label: "Address Type",
    required: true,
    options: ["Home", "Office", "Temporary", "Permanent"]
  },
  { 
    name: "dob2", 
    type: "date", 
    label: "Date of Birth", 
    required: false 
  },
  { 
    name: "fullName3", 
    type: "text", 
    label: "Full Name", 
    required: true, 
    defaultValue: "John Doe",
    placeholder: "Enter your full name"
  },
  { 
    name: "age3", 
    type: "number", 
    label: "Age", 
    required: false,
    min: 18,
    max: 100,
    placeholder: "Enter your age"
  },
  {
    name: "addressType3",
    type: "select",
    label: "Address Type",
    required: true,
    options: ["Home", "Office", "Temporary", "Permanent"]
  },
  { 
    name: "dob3", 
    type: "date", 
    label: "Date of Birth", 
    required: false 
  },
  { 
    name: "fullName4", 
    type: "text", 
    label: "Full Name", 
    required: true, 
    defaultValue: "John Doe",
    placeholder: "Enter your full name"
  },
  { 
    name: "age4", 
    type: "number", 
    label: "Age", 
    required: false,
    min: 18,
    max: 100,
    placeholder: "Enter your age"
  },
  {
    name: "addressType4",
    type: "select",
    label: "Address Type",
    required: true,
    options: ["Home", "Office", "Temporary", "Permanent"]
  },
  { 
    name: "dob4", 
    type: "date", 
    label: "Date of Birth", 
    required: false 
  },
  {
    name: "city",
    type: "text",
    label: "City",
    required: true,
    placeholder: "Enter your city"
  },
  {
    name: "country",
    type: "select",
    label: "Country",
    required: true,
    options: ["India", "USA", "UK", "Canada", "Australia"]
  },
  {
    name: "zipCode",
    type: "text",
    label: "ZIP/Postal Code",
    required: true,
    placeholder: "Enter ZIP code"
  },
  {
    name: "yearsAtAddress",
    type: "number",
    label: "Years at Current Address",
    required: false,
    min: 0,
    max: 50,
    placeholder: "Enter number of years"
  }
];

/**
 * Simulates API call to fetch dynamic field configurations
 */
export const fetchDynamicFields = async (): Promise<DynamicField[]> => {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockFieldsData);
    }, 500);
  });
};

/**
 * Fetches saved form data (if any)
 */
export const fetchSavedFormData = async (): Promise<Record<string, any>> => {
  // Simulate fetching saved data
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({});
    }, 300);
  });
};
