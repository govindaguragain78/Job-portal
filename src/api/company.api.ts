import API from "./index";
import { ICompanyData } from "@/types/company.types";

export const getCompany = async () => {
  const response = await API.get("/companies");
  return response.data;
};

export const createCompany = async (data: ICompanyData) => {
  const response = await API.post("/companies", data);
  return response.data;
};

export const updateCompany = async (data: ICompanyData) => {
  const response = await API.put("/companies", data);
  return response.data;
};

export const deleteCompany = async () => {
  const response = await API.delete("/companies");
  return response.data;
};