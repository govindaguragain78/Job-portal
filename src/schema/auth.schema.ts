import * as yup from "yup";
import { UserRole } from "@/types/auth.types";

//* login schema

export const loginSchema = yup.object({
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),

  password: yup
    .string()
    .required("Password is required"),
});

//* register schema

export const registerSchema = yup.object({
  name: yup
    .string()
    .required("Name is required"),

  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),

  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .matches(
      /[A-Z]/,
      "At least one uppercase letter is required"
    )
    .matches(
      /[a-z]/,
      "At least one lowercase letter is required"
    )
    .matches(
      /\d/,
      "At least one number is required"
    )
    .matches(
      /[!@#$%^&*]/,
      "At least one special symbol is required"
    )
    .required("Password is required"),

  confirmPassword: yup
    .string()
    .oneOf(
      [yup.ref("password")],
      "Passwords must match"
    )
    .required("Confirm password is required"),

  role: yup
    .mixed<UserRole>()
    .oneOf(Object.values(UserRole))
    .required("Role is required"),
});