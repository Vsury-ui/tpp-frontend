"use client";

import { FormControl, InputLabel, Select, MenuItem, FormHelperText } from "@mui/material";
import { Controller } from "react-hook-form";

const CustomSelect = ({
  name,
  control,
  label,
  options = [],
  required = false,
  disabled = false,
  placeholder = "Select an option",
  ...rest
}) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormControl
          fullWidth
          error={!!error}
          sx={{
            mb: 0,
            width: "200px",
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
            "& .MuiSelect-select": {
              padding: "14px 16px",
              minHeight: "1.4375em",
            },
          }}
        >
          <InputLabel required={required}>{label}</InputLabel>
          <Select
            {...field}
            label={label}
            disabled={disabled}
            {...rest}
           
          >
            {options.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
          {error && (
            <FormHelperText sx={{ fontSize: "0.85rem", mt: 0.75, ml: 0.5, fontWeight: 500 }}>
              {error.message}
            </FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
};

export default CustomSelect;
