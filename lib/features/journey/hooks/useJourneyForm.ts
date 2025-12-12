import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { useEffect } from "react";
import { updateBasicInfo, nextStep } from "../journeySlice";

export const useJourneyForm = (schema, stepName) => {
  const dispatch = useAppDispatch();
  const formData = useAppSelector((state) => state.journey.formData[stepName]);
  const isLoading = useAppSelector((state) => state.journey.isLoading);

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
    resolver: yupResolver(schema),
    mode: "all",
    reValidateMode: "onChange",
    criteriaMode: "all",
    defaultValues: formData || {},
  });

  // Reset form with fetched data when it changes and trigger validation
  useEffect(() => {
    if (formData && Object.keys(formData).length > 0) {
      reset(formData, { keepErrors: false, keepDirty: false });
      // Trigger validation after reset to update isValid state
      setTimeout(() => trigger(), 0);
    }
  }, [formData, reset, trigger]);

  const onSubmit = (data) => {
    // Update Redux state based on step name
    switch (stepName) {
      case "basicInfo":
        dispatch(updateBasicInfo(data));
        break;
      // Add more cases for other steps
      default:
        break;
    }
    // Move to next step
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
  };
};
