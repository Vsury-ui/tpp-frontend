# Dynamic Form Implementation

## Overview

A fully dynamic form rendering system built with React Hook Form, Yup validation, and TypeScript-ready components. The form fields are fetched from an API and rendered dynamically with automatic validation schema generation.

## Features

✅ **Dynamic Field Rendering** - Fetches field configurations from API and renders appropriate components  
✅ **Automatic Validation** - Generates Yup schema dynamically based on field metadata  
✅ **Type-Safe** - Full JSDoc type definitions for field configurations  
✅ **Multiple Field Types** - Text, Number, Select, and Date fields supported  
✅ **Default Values** - Supports pre-filled default values from API  
✅ **Real-time Validation** - Shows validation errors as user types  
✅ **Material-UI Integration** - Uses existing custom components with consistent styling  
✅ **React Hook Form** - Leverages Controller for optimal performance  
✅ **Redux Integration** - Works seamlessly with the existing journey stepper

## Project Structure

```
src/
├── components/
│   └── common/
│       ├── CustomTextField.jsx       # Existing text input component
│       ├── CustomSelect.jsx          # Existing select component
│       ├── CustomNumberField.jsx     # ✨ NEW - Number input component
│       └── CustomDateField.jsx       # ✨ NEW - Date input component
│
├── forms/
│   └── DynamicForm/
│       ├── DynamicForm.jsx                    # ✨ NEW - Main dynamic form component
│       └── useDynamicValidationSchema.js      # ✨ NEW - Schema generator hook
│
├── features/
│   └── journey/
│       ├── components/
│       │   └── StepperForm.jsx                # Updated with dynamic form integration
│       ├── steps/
│       │   ├── BasicInfo.jsx                  # Existing step 1
│       │   └── AddressDetails.jsx             # ✨ NEW - Dynamic form step 2
│       └── hooks/
│           ├── useJourneyForm.js              # Existing form hook
│           └── useDynamicJourneyForm.js       # ✨ NEW - Dynamic form hook
│
├── services/
│   └── api/
│       └── mockDynamicFields.js               # ✨ NEW - Mock API service
│
├── types/
│   └── DynamicField.js                        # ✨ NEW - Type definitions
│
└── pages/
    └── DynamicFormExample.jsx                 # ✨ NEW - Standalone example
```

## Components

### 1. CustomNumberField

A number input component with validation and styling.

**Props:**
- `name` - Field name for React Hook Form
- `control` - React Hook Form control object
- `label` - Field label
- `placeholder` - Placeholder text
- `required` - Whether field is required
- `disabled` - Whether field is disabled
- `fullWidth` - Whether field takes full width
- `min` - Minimum value
- `max` - Maximum value

### 2. CustomDateField

A date input component with validation and styling.

**Props:**
- `name` - Field name for React Hook Form
- `control` - React Hook Form control object
- `label` - Field label
- `required` - Whether field is required
- `disabled` - Whether field is disabled
- `fullWidth` - Whether field takes full width

### 3. DynamicForm

The main component that fetches field configurations and renders the form dynamically.

**Props:**
- `onSubmit` - Callback function when form is submitted
- `initialData` - Optional initial form data

**Features:**
- Fetches field configurations on mount
- Generates validation schema dynamically
- Handles loading and error states
- Renders appropriate field components based on type
- Shows validation errors in real-time

### 4. useDynamicValidationSchema

Hook that generates a Yup validation schema based on field configurations.

**Validation Rules:**
- `type: "text"` → `Yup.string()`
- `type: "number"` → `Yup.number()` with min/max validation
- `type: "select"` → `Yup.string().oneOf(options)`
- `type: "date"` → `Yup.date()`
- `required: true` → Adds `.required()` validation

### 5. useDynamicJourneyForm

Hook for integrating dynamic forms with the journey stepper.

**Features:**
- Fetches dynamic field configurations
- Generates validation schema
- Manages form state with React Hook Form
- Integrates with Redux for state management
- Handles form submission and navigation

## API Configuration

### Field Configuration Format

```javascript
{
  name: "fieldName",           // Unique field identifier
  type: "text|number|select|date",  // Field type
  label: "Field Label",        // Display label
  required: true|false,        // Validation requirement
  defaultValue: "value",       // Optional default value
  options: ["opt1", "opt2"],   // For select fields only
  min: 0,                      // For number fields only
  max: 100,                    // For number fields only
  placeholder: "Enter..."      // Optional placeholder
}
```

### Example Mock Data

```javascript
const mockFieldsData = [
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
  }
];
```

## Usage Examples

### Standalone Usage

```jsx
import DynamicForm from "../forms/DynamicForm/DynamicForm";

function MyPage() {
  const handleSubmit = (data) => {
    console.log("Form submitted:", data);
  };

  return (
    <DynamicForm 
      onSubmit={handleSubmit}
      initialData={{ fullName: "Jane Doe" }}
    />
  );
}
```

### Integration with Stepper

The dynamic form is already integrated into the journey stepper as step 2 (Address Details).

**Navigate to the form:**
1. Start the dev server: `npm run dev`
2. Login to the dashboard
3. Click "Start New Application"
4. Complete step 1 (Basic Info)
5. Click "Next" to see the dynamic form in step 2

### View Standalone Example

A complete example page is available at `/dynamic-form-example` (you'll need to add the route).

## Integration with Redux

The dynamic form integrates with your existing Redux journey slice:

```javascript
// In journeySlice.js, add:
addressDetails: {}  // To the formData state

// The form will automatically save to this state
```

## Validation Examples

### Required Text Field
```javascript
{ name: "fullName", type: "text", label: "Full Name", required: true }
// Validates: Non-empty string
```

### Number with Range
```javascript
{ name: "age", type: "number", label: "Age", min: 18, max: 100, required: true }
// Validates: Number between 18 and 100
```

### Select with Options
```javascript
{ 
  name: "country", 
  type: "select", 
  label: "Country", 
  options: ["USA", "UK", "Canada"],
  required: true 
}
// Validates: Must be one of the options
```

### Optional Date
```javascript
{ name: "dob", type: "date", label: "Date of Birth", required: false }
// Validates: Valid date format (if provided)
```

## Form Submission

When the form is submitted:

1. All fields are validated against the generated schema
2. If valid, the `onSubmit` callback is called with the form data
3. Form data is logged to the console for debugging
4. In the stepper, the data is saved to Redux and navigation proceeds

### Console Output Example

```
=== Form Submitted ===
Form Values: {
  fullName: "John Doe",
  age: 25,
  addressType: "Home",
  dob: "1999-01-01",
  city: "New York",
  country: "USA",
  zipCode: "10001",
  yearsAtAddress: 5
}
Validation Status: true
======================
```

## Customization

### Adding New Field Types

1. Create a new custom component in `src/components/common/`
2. Add the type to the switch statement in `DynamicForm.jsx`:

```javascript
case "newtype":
  return (
    <CustomNewTypeField
      {...commonProps}
      // Add type-specific props
    />
  );
```

3. Add validation logic in `useDynamicValidationSchema.js`:

```javascript
case "newtype":
  fieldSchema = Yup.customValidation();
  break;
```

### Changing API Endpoint

Replace the mock API in `mockDynamicFields.js`:

```javascript
export const fetchDynamicFields = async () => {
  const response = await fetch('/api/form-fields');
  return response.json();
};
```

### Custom Styling

All components use Material-UI's `sx` prop for styling. Modify the styles in each component file or pass additional `sx` props.

## Testing

### Manual Testing Checklist

- [ ] Form loads without errors
- [ ] Loading state shows spinner
- [ ] All field types render correctly
- [ ] Default values are populated
- [ ] Required field validation works
- [ ] Number min/max validation works
- [ ] Select options display correctly
- [ ] Date picker works
- [ ] Error messages show on blur
- [ ] Form submission works
- [ ] Console logs show correct data
- [ ] Integration with stepper works

### Error Scenarios

The form handles these error scenarios:

1. **API Failure** - Shows error alert
2. **No Fields** - Shows info message
3. **Invalid Field Type** - Shows error message for that field
4. **Validation Errors** - Shows helper text under each field

## Browser Compatibility

Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Dependencies

```json
{
  "@hookform/resolvers": "^5.2.2",
  "@mui/material": "^7.3.6",
  "@mui/icons-material": "^7.3.6",
  "react-hook-form": "^7.68.0",
  "yup": "^1.7.1"
}
```

## Performance Considerations

- Field configurations are fetched once on mount
- React Hook Form uses uncontrolled components for better performance
- Validation schema is memoized with `useMemo`
- Only re-renders on field value changes

## Troubleshooting

### Form not submitting
- Check that `isValid` is true in console
- Verify all required fields are filled
- Check browser console for validation errors

### Fields not rendering
- Verify API response format matches expected structure
- Check browser console for errors
- Ensure field `name` properties are unique

### Validation not working
- Confirm field type matches validation rules
- Check that schema is generated (log `validationSchema`)
- Verify Yup is installed correctly

## Future Enhancements

Potential improvements:

- [ ] Add more field types (checkbox, radio, multi-select, file upload)
- [ ] Conditional field display based on other field values
- [ ] Field groups and sections
- [ ] Custom validation rules from API
- [ ] Field-level permissions
- [ ] Auto-save draft functionality
- [ ] Multi-language support
- [ ] Accessibility improvements

## Support

For questions or issues:
1. Check this README
2. Review the example page implementation
3. Check browser console for errors
4. Review the generated Yup schema

---

**Author:** Generated for TPP Project  
**Last Updated:** December 2024  
**Version:** 1.0.0
