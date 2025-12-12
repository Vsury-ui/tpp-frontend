"use client";

import { TextField } from "@mui/material";
import { Controller } from "react-hook-form";

const CustomDateField = ({
  name,
  control,
  label,
  required = false,
  disabled = false,
  fullWidth = false,
  ...rest
}) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          label={label}
          type="date"
          required={required}
          disabled={disabled}
          fullWidth={fullWidth}
          variant="outlined"
          error={!!error}
          helperText={error?.message}
          InputLabelProps={{
            shrink: true,
          }}
          sx={{
            mb: 0,
            "& .MuiOutlinedInput-root": {
              borderRadius: "8px",
              backgroundColor: "#f9fafb",
              transition: "all 0.2s ease",
              fontSize: "1rem",
              "& fieldset": {
                borderColor: "#e5e7eb",
                borderWidth: "1.5px",
              },
              "&:hover": {
                backgroundColor: "#f3f4f6",
                "& fieldset": {
                  borderColor: "#667eea",
                },
              },
              "&.Mui-focused": {
                backgroundColor: "white",
                "& fieldset": {
                  borderColor: "#667eea",
                  borderWidth: "2px",
                },
              },
              "&.Mui-error": {
                "& fieldset": {
                  borderColor: "#ef4444",
                },
              },
              "&.Mui-disabled": {
                backgroundColor: "#f3f4f6",
              },
            },
            "& .MuiInputLabel-root": {
              fontWeight: 600,
              fontSize: "0.95rem",
              color: "#374151",
              "&.Mui-focused": {
                color: "#667eea",
                fontWeight: 600,
              },
              "&.Mui-error": {
                color: "#ef4444",
              },
            },
            "& .MuiFormHelperText-root": {
              fontSize: "0.85rem",
              mt: 0.75,
              ml: 0.5,
              fontWeight: 500,
            },
            "& .MuiInputBase-input": {
              padding: "14px 16px",
            },
          }}
          {...rest}
        />
      )}
    />
  );
};

export default CustomDateField;
