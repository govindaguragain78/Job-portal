import {
  ILoginData,
  IRegisterRequest,
} from "@/types/auth.types";
import API from "./index";

//* register
export const registerUser = async (
  data: IRegisterRequest
) => {
  try {
    const response = await API.post(
      "/auth/register",
      data
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response.data;
  }
};

//* login
export const loginUser = async (
  data: ILoginData
) => {
  try {
    const response = await API.post(
      "/auth/login",
      data
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response.data;
  }
};

//* get profile
export const getProfile = async () => {
  try {
    const response = await API.get(
      "/auth/profile"
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response.data;
  }
};

//* update profile
export const updateProfile = async (
  data: FormData
) => {
  try {
    const response = await API.put(
      "/auth/profile",
      data
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response.data;
  }
};

//* logout
export const logoutUser = async () => {
  try {
    const response = await API.post(
      "/auth/logout"
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response.data;
  }
};

//* forgot password
export const forgotPassword = async (
  email: string
) => {
  try {
    const response = await API.post(
      "/auth/forgot-password",
      {
        email,
      }
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response.data;
  }
};

//* reset password
export const resetPassword = async (
  token: string,
  password: string
) => {
  try {
    const response = await API.post(
      `/auth/reset-password/${token}`,
      {
        password,
      }
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response.data;
  }
};