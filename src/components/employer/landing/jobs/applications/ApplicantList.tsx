"use client";

import { useParams } from "next/navigation";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import axios from "axios";

import {
  getJobApplicants,
  updateApplicationStatus,
} from "@/api/application.api";
import {
  ApplicationStatus,
  IApplication,
} from "@/types/application.types";
import ApplicantCard from "./ApplicantCard";

const ApplicantList = () => {
  const params = useParams();
  const queryClient = useQueryClient();

  const jobId = params.id as string;

  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["job-applicants", jobId],
    queryFn: () => getJobApplicants(jobId),
  });

  const {
    mutate,
    isPending,
  } = useMutation({
    mutationFn: updateApplicationStatus,

    onSuccess: (response) => {
      toast.success(
        response.message ||
          "Application status updated successfully"
      );

      queryClient.invalidateQueries({
        queryKey: ["job-applicants", jobId],
      });
    },

    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Failed to update application status"
        );
      } else {
        toast.error(
          "Failed to update application status"
        );
      }
    },
  });

  const applications: IApplication[] =
    data?.data || [];

  const handleStatusChange = (
    applicationId: string,
    status: ApplicationStatus
  ) => {
    mutate({
      applicationId,
      status,
    });
  };

  if (isLoading) {
    return (
      <p className="mt-6">
        Loading applicants...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="mt-6">
        Failed to load applicants.
      </p>
    );
  }

  if (applications.length === 0) {
    return (
      <p className="mt-6 text-gray-400">
        No applicants found.
      </p>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      {applications.map((application) => (
        <ApplicantCard
          key={application._id}
          application={application}
          onStatusChange={handleStatusChange}
          isPending={isPending}
        />
      ))}
    </div>
  );
};

export default ApplicantList;