import API from "./index";

import {
  ILoginData,
  IRegisterRequest,
} from "@/types/auth.types";

export const registerUser = async (
  data: IRegisterRequest
) => {
  const response = await API.post(
    "/auth/register",
    data
  );

  return response.data;
};

export const loginUser = async (
  data: ILoginData
) => {
  const response = await API.post(
    "/auth/login",
    data
  );

  return response.data;
};

export const getProfile = async () => {
  const response = await API.get(
    "/auth/profile"
  );

  return response.data;
};

export const updateProfile = async (
  data: FormData
) => {
  const response = await API.put(
    "/auth/profile",
    data
  );

  return response.data;
};

export const logoutUser = async () => {
  const response = await API.post(
    "/auth/logout"
  );

  return response.data;
};

// Forgot password
export const forgotPassword = async (
  email: string
) => {
  const response = await API.post(
    "/auth/forgot-password",
    {
      email,
    }
  );

  return response.data;
};

// Reset password
export const resetPassword = async (
  token: string,
  password: string
) => {
  const response = await API.post(
    `/auth/reset-password/${token}`,
    {
      password,
    }
  );

  return response.data;
};