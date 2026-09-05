import * as yup from "yup";

export const companySchema = yup.object({
  name: yup
    .string()
    .required("Company name is required"),

  description: yup
    .string()
    .required("Description is required"),

  location: yup
    .string()
    .required("Location is required"),

  website: yup
    .string()
    .url("Enter a valid website URL")
    .optional(),
});