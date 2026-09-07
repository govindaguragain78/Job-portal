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

const JobApplicationsPage = () => {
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

  const { mutate, isPending } = useMutation({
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
    return <p>Loading applicants...</p>;
  }

  if (isError) {
    return <p>Failed to load applicants.</p>;
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">
        Applicants
      </h1>

      <div className="mt-6 space-y-4">
        {applications.length === 0 ? (
          <p>No applicants found.</p>
        ) : (
          applications.map((application) => (
            <div
              key={application._id}
              className="border border-gray-200 bg-white p-5 text-black"
            >
              <h2 className="text-xl font-semibold">
                {application.applicant?.name}
              </h2>

              <p className="mt-2">
                {application.applicant?.email}
              </p>

              <p className="mt-2">
                Status: {application.status}
              </p>

              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() =>
                    handleStatusChange(
                      application._id,
                      "SHORTLISTED"
                    )
                  }
                  className="bg-black px-4 py-2 text-white disabled:opacity-50"
                >
                  Shortlist
                </button>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() =>
                    handleStatusChange(
                      application._id,
                      "REJECTED"
                    )
                  }
                  className="border border-gray-400 px-4 py-2 disabled:opacity-50"
                >
                  Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default JobApplicationsPage;