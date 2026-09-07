import API from "./index";
import { ApplicationStatus } from "@/types/application.types";

export const applyForJob = async (jobId: string) => {
  const response = await API.post(
    `/applications/apply/${jobId}`
  );

  return response.data;
};

export const getMyApplications = async () => {
  const response = await API.get(
    "/applications/my-applications"
  );

  return response.data;
};

export const getJobApplicants = async (jobId: string) => {
  const response = await API.get(
    `/applications/job/${jobId}/applicants`
  );

  return response.data;
};

export const updateApplicationStatus = async ({
  applicationId,
  status,
}: {
  applicationId: string;
  status: ApplicationStatus;
}) => {
  const response = await API.put(
    `/applications/${applicationId}/status`,
    { status }
  );

  return response.data;
};

export const withdrawApplication = async (
  applicationId: string
) => {
  const response = await API.delete(
    `/applications/${applicationId}`
  );

  return response.data;
};