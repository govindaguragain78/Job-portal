import API from "./index";

import { ICompanyData } from "@/types/company.types";

//* get company
export const getCompany = async () => {
  try {
    const response = await API.get(
      "/companies"
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* create company
export const createCompany = async (
  data: ICompanyData
) => {
  try {
    const response = await API.post(
      "/companies",
      data
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* update company
export const updateCompany = async (
  data: ICompanyData
) => {
  try {
    const response = await API.put(
      "/companies",
      data
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* delete company
export const deleteCompany = async () => {
  try {
    const response = await API.delete(
      "/companies"
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};