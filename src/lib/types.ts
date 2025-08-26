export interface UserDataProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
  onFormChange?: (field: string, value: string) => void; // Nueva prop opcional
}