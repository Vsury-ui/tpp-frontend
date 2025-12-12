"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Grid, Typography, CircularProgress, Alert } from "@mui/material";
import CustomTextField from "@/components/common/CustomTextField";
import CustomSelect from "@/components/common/CustomSelect";
import CustomNumberField from "@/components/common/CustomNumberField";
import CustomDateField from "@/components/common/CustomDateField";
import { fetchDynamicFields } from "@/lib/services/api/mockDynamicFields";
import {
  useDynamicValidationSchema,
  generateDefaultValues,
} from "./useDynamicValidationSchema";

/**
 * DynamicForm Component
 * Renders form fields dynamically based on API configuration
 * @param {Object} props
 * @param {Function} props.onSubmit - Callback function when form is submitted
 * @param {Object} props.initialData - Initial form data (optional)
 */
const DynamicForm = ({ onSubmit, initialData = {} }) => {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Generate validation schema based on fetched fields
  const validationSchema = useDynamicValidationSchema(fields);

  // Initialize React Hook Form
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onChange",
    defaultValues: {},
  });

  // Fetch dynamic field configuration on mount
  useEffect(() => {
    const loadFields = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedFields = await fetchDynamicFields();
        setFields(fetchedFields);

        // Generate default values and merge with initial data
        const defaultValues = generateDefaultValues(fetchedFields);
        const mergedValues = { ...defaultValues, ...initialData };
        reset(mergedValues);
      } catch (err) {
        setError("Failed to load form fields. Please try again.");
        console.error("Error fetching fields:", err);
      } finally {
        setLoading(false);
      }
    };

    loadFields();
  }, [initialData, reset]);

  // Handle form submission
  const handleFormSubmit = (data) => {
    console.log("=== Form Submitted ===");
    console.log("Form Values:", data);
    console.log("Validation Status:", isValid);
    console.log("======================");

    if (onSubmit) {
      onSubmit(data);
    }
  };

  // Render appropriate field component based on type
  const renderField = (field) => {
    const commonProps = {
      key: field.name,
      name: field.name,
      control: control,
      label: field.label,
      required: field.required,
    };

    switch (field.type) {
      case "text":
        return (
          <CustomTextField
            {...commonProps}
            placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
            fullWidth
          />
        );

      case "number":
        return (
          <CustomNumberField
            {...commonProps}
            placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
            min={field.min}
            max={field.max}
            fullWidth
          />
        );

      case "select":
        // Transform string options to the format expected by CustomSelect
        const selectOptions = (field.options || []).map((option) => ({
          value: option,
          label: option,
        }));

        return (
          <CustomSelect
            {...commonProps}
            options={selectOptions}
            placeholder={field.placeholder || "Select an option"}
            fullWidth
          />
        );

      case "date":
        return <CustomDateField {...commonProps} fullWidth />;

      default:
        return (
          <Typography color="error" variant="body2">
            Unknown field type: {field.type}
          </Typography>
        );
    }
  };

  // Show loading state
  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 300,
          flexDirection: "column",
        }}
      >
        <CircularProgress size={40} sx={{ color: "#667eea", mb: 2 }} />
        <Typography variant="body1" color="text.secondary">
          Loading form fields...
        </Typography>
      </Box>
    );
  }

  // Show error state
  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  // Show empty state
  if (!fields || fields.length === 0) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="info">No form fields configured.</Alert>
      </Box>
    );
  }

  return (
    <Box
      component="form"
      id="dynamic-form"
      onSubmit={handleSubmit(handleFormSubmit)}
      sx={{ width: "100%" }}
    >
      <Box sx={{ px: 3, py: 2 }}>
        <Typography
          variant="h6"
          sx={{
            mb: 3,
            fontWeight: 600,
            color: "#374151",
          }}
        >
          Address Details
        </Typography>

        <Grid container spacing={3}>
          {fields.map((field) => (
            <Grid item xs={12} sm={6} md={4} key={field.name}>
              {renderField(field)}
            </Grid>
          ))}
        </Grid>

        {/* Display validation errors summary (optional) */}
        {Object.keys(errors).length > 0 && (
          <Box sx={{ mt: 3 }}>
            <Alert severity="error">
              Please fix the errors above before proceeding.
            </Alert>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default DynamicForm;
