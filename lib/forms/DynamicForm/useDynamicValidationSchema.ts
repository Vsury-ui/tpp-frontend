import { useMemo } from "react";
import * as Yup from "yup";

/**
 * Hook to generate dynamic Yup validation schema based on field configuration
 * @param {Array} fields - Array of field configurations
 * @returns {Object} Yup validation schema
 */
export const useDynamicValidationSchema = (fields) => {
  const schema = useMemo(() => {
    if (!fields || fields.length === 0) {
      return Yup.object().shape({});
    }

    const schemaFields = {};

    fields.forEach((field) => {
      let fieldSchema;

      // Create base schema based on field type
      switch (field.type) {
        case "text":
          fieldSchema = Yup.string().trim();
          if (field.required) {
            fieldSchema = fieldSchema.required(`${field.label} is required`);
          }
          break;

        case "number":
          fieldSchema = Yup.number()
            .typeError(`${field.label} must be a number`)
            .transform((value, originalValue) => {
              // Handle empty string
              return originalValue === "" ? undefined : value;
            });
          
          if (field.min !== undefined) {
            fieldSchema = fieldSchema.min(
              field.min,
              `${field.label} must be at least ${field.min}`
            );
          }
          
          if (field.max !== undefined) {
            fieldSchema = fieldSchema.max(
              field.max,
              `${field.label} must be at most ${field.max}`
            );
          }
          
          if (field.required) {
            fieldSchema = fieldSchema.required(`${field.label} is required`);
          } else {
            fieldSchema = fieldSchema.nullable();
          }
          break;

        case "select":
          fieldSchema = Yup.string();
          
          if (field.options && field.options.length > 0) {
            fieldSchema = fieldSchema.oneOf(
              field.options,
              `${field.label} must be one of: ${field.options.join(", ")}`
            );
          }
          
          if (field.required) {
            fieldSchema = fieldSchema.required(`${field.label} is required`);
          }
          break;

        case "date":
          fieldSchema = Yup.date()
            .typeError(`${field.label} must be a valid date`)
            .transform((value, originalValue) => {
              // Handle empty string
              return originalValue === "" ? undefined : value;
            });
          
          if (field.required) {
            fieldSchema = fieldSchema.required(`${field.label} is required`);
          } else {
            fieldSchema = fieldSchema.nullable();
          }
          break;

        default:
          fieldSchema = Yup.mixed();
          if (field.required) {
            fieldSchema = fieldSchema.required(`${field.label} is required`);
          }
      }

      schemaFields[field.name] = fieldSchema;
    });

    return Yup.object().shape(schemaFields);
  }, [fields]);

  return schema;
};

/**
 * Generate default values from field configuration
 * @param {Array} fields - Array of field configurations
 * @returns {Object} Default values object
 */
export const generateDefaultValues = (fields) => {
  if (!fields || fields.length === 0) {
    return {};
  }

  const defaultValues = {};

  fields.forEach((field) => {
    if (field.defaultValue !== undefined) {
      defaultValues[field.name] = field.defaultValue;
    } else {
      // Set appropriate empty values based on type
      switch (field.type) {
        case "text":
        case "select":
          defaultValues[field.name] = "";
          break;
        case "number":
          defaultValues[field.name] = "";
          break;
        case "date":
          defaultValues[field.name] = "";
          break;
        default:
          defaultValues[field.name] = "";
      }
    }
  });

  return defaultValues;
};
