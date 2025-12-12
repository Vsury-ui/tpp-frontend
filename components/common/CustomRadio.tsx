"use client";

import { FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, FormHelperText, Box } from "@mui/material";
import { Controller } from "react-hook-form";

const CustomRadio = ({
  name,
  control,
  label,
  options = [],
  required = false,
  disabled = false,
  row = true,
  ...rest
}) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormControl
          component="fieldset"
          error={!!error}
          disabled={disabled}
          sx={{ mb: 0, width: "100%" }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <FormLabel
              component="legend"
              required={required}
              sx={{
                fontWeight: 600,
                fontSize: "0.95rem",
                color: "#374151",
                mb: 0,
                "&.Mui-focused": {
                  color: "#667eea",
                },
                "&.Mui-error": {
                  color: "#ef4444",
                },
              }}
            >
              {label}
            </FormLabel>
            <RadioGroup {...field} row={row} sx={{ gap: 2, mb: 0 }}>
            {options.map((option) => (
              <FormControlLabel
                key={option.value}
                value={option.value}
                control={
                  <Radio
                    sx={{
                      color: "#9ca3af",
                      "&.Mui-checked": {
                        color: "#667eea",
                      },
                    }}
                  />
                }
                label={option.label}
                sx={{
                  mr: 1,
                  "& .MuiFormControlLabel-label": {
                    fontSize: "1rem",
                    fontWeight: 500,
                    color: "#374151",
                  },
                }}
              />
            ))}
            </RadioGroup>
          </Box>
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

export default CustomRadio;
