import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { useEffect, useState } from "react";
import { nextStep } from "../journeySlice";
import { fetchDynamicFields } from "../../../services/api/mockDynamicFields";
import {
  useDynamicValidationSchema,
  generateDefaultValues,
} from "../../../forms/DynamicForm/useDynamicValidationSchema";

/**
 * Hook for managing dynamic forms in the journey stepper
 * @param {string} stepName - Name of the current step
 * @returns {Object} Form control and state
 */
export const useDynamicJourneyForm = (stepName) => {
  const dispatch = useAppDispatch();
  const formData = useAppSelector((state) => state.journey.formData[stepName]);
  const [fields, setFields] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  // Generate validation schema based on fetched fields
  const validationSchema = useDynamicValidationSchema(fields);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid, isDirty, isValidating },
    reset,
    watch,
    setValue,
    getValues,
    trigger,
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "all",
    reValidateMode: "onChange",
    criteriaMode: "all",
    defaultValues: {},
  });

  // Fetch dynamic field configuration
  useEffect(() => {
    const loadFields = async () => {
      try {
        setIsLoading(true);
        setLoadError(null);
        const fetchedFields = await fetchDynamicFields();
        setFields(fetchedFields);

        // Generate default values and merge with saved form data
        const defaultValues = generateDefaultValues(fetchedFields);
        const mergedValues = { ...defaultValues, ...(formData || {}) };
        reset(mergedValues, { keepErrors: false, keepDirty: false });
        // Trigger validation after reset
        setTimeout(() => trigger(), 0);
      } catch (err) {
        setLoadError("Failed to load form fields");
        console.error("Error fetching fields:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadFields();
  }, [formData, reset, trigger]);

  const onSubmit = (data) => {
    console.log(`${stepName} form submitted:`, data);

    // In a real application, you would dispatch an action to update Redux
    // For now, we'll just move to the next step
    // dispatch(updateAddressDetails(data));
    
    dispatch(nextStep());
  };

  return {
    control,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isValid,
    isDirty,
    isValidating,
    reset,
    watch,
    setValue,
    getValues,
    trigger,
    isLoading,
    fields,
    loadError,
  };
};
