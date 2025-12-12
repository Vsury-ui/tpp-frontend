export interface DynamicFieldOption {
  value: string;
  label: string;
}

export type FieldType = "text" | "number" | "select" | "date";

export interface DynamicField {
  name: string;
  type: FieldType;
  label: string;
  required?: boolean;
  defaultValue?: string | number;
  options?: string[];
  min?: number;
  max?: number;
  placeholder?: string;
}
