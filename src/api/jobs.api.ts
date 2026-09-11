import { ICreateJobData } from "@/types/job.types";
import API from "./index";

//* get all jobs
export const getAllJobs = async (params?: {
  search?: string;
  location?: string;
  jobType?: string;
  page?: number;
  limit?: number;
}) => {
  try {
    const response = await API.get("/jobs", {
      params,
    });

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* get single job
export const getSingleJob = async (
  id: string
) => {
  try {
    const response = await API.get(
      `/jobs/${id}`
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* get employer jobs
export const getEmployerJobs = async () => {
  try {
    const response = await API.get(
      "/jobs/my-jobs"
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* create job
export const createJob = async (
  data: ICreateJobData
) => {
  try {
    const response = await API.post(
      "/jobs",
      data
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* update job
export const updateJob = async ({
  id,
  data,
}: {
  id: string;
  data: ICreateJobData;
}) => {
  try {
    const response = await API.put(
      `/jobs/${id}`,
      data
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* delete job
export const deleteJob = async (
  id: string
) => {
  try {
    const response = await API.delete(
      `/jobs/${id}`
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};