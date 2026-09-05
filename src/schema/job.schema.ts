import * as yup from "yup";

export const jobSchema = yup.object({
  title: yup
    .string()
    .required("Title is required"),

  description: yup
    .string()
    .required("Description is required"),

  location: yup
    .string()
    .required("Location is required"),

  salary: yup
    .number()
    .typeError("Salary must be a number")
    .positive("Salary must be positive")
    .optional(),

  jobType: yup
    .string()
    .required("Job type is required"),
});