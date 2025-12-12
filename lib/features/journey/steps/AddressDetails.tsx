"use client";

import { useEffect, useRef } from "react";
import { useAppSelector } from "@/lib/store/hooks";
import DynamicForm from "../../../forms/DynamicForm/DynamicForm";

/**
 * AddressDetails Step Component
 * Uses the DynamicForm component to render fields dynamically
 */
const AddressDetails = () => {
  const formData = useAppSelector((state) => state.journey.formData.addressDetails);
  const dynamicFormRef = useRef(null);

  return (
    <DynamicForm
      ref={dynamicFormRef}
      initialData={formData || {}}
      onSubmit={(data) => {
        // This will be handled by the parent form in StepperForm
        console.log("Address Details submitted:", data);
      }}
    />
  );
};

export default AddressDetails;
