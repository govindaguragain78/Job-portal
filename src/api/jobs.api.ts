import { ICreateJobData } from "@/types/job.types";
import API from "./index";

export const getAllJobs = async (params?: {
  search?: string;
  location?: string;
  jobType?: string;
  page?: number;
  limit?: number;
}) => {
  const response = await API.get("/jobs", {
    params,
  });

  return response.data;
};

export const getSingleJob = async (id: string) => {
  const response = await API.get(`/jobs/${id}`);

  return response.data;
};

export const getEmployerJobs = async () => {
  const response = await API.get("/jobs/my-jobs");

  return response.data;
};

export const createJob = async (data: ICreateJobData) => {
  const response = await API.post("/jobs", data);

  return response.data;
};

export const updateJob = async ({
  id,
  data,
}: {
  id: string;
  data: ICreateJobData;
}) => {
  const response = await API.put(`/jobs/${id}`, data);

  return response.data;
};

export const deleteJob = async (id: string) => {
  const response = await API.delete(`/jobs/${id}`);

  return response.data;
};