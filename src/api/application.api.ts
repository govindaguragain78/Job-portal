import API from "./index";
import { ApplicationStatus } from "@/types/application.types";

//* apply for job
export const applyForJob = async (
  jobId: string
) => {
  try {
    const response = await API.post(
      `/applications/apply/${jobId}`
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* get my applications
export const getMyApplications = async () => {
  try {
    const response = await API.get(
      "/applications/my-applications"
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* get job applicants
export const getJobApplicants = async (
  jobId: string
) => {
  try {
    const response = await API.get(
      `/applications/job/${jobId}/applicants`
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* update application status
export const updateApplicationStatus = async ({
  applicationId,
  status,
}: {
  applicationId: string;
  status: ApplicationStatus;
}) => {
  try {
    const response = await API.put(
      `/applications/${applicationId}/status`,
      { status }
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};

//* withdraw application
export const withdrawApplication = async (
  applicationId: string
) => {
  try {
    const response = await API.delete(
      `/applications/${applicationId}`
    );

    return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    throw error?.response?.data;
  }
};