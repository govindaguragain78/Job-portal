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
import ProtectedRoute from "@/components/common/ProtectedRoute";
import { UserRole } from "@/types/auth.types";

const ApplicantsPage = () => {
  const params = useParams();
  const queryClient = useQueryClient();

  const jobId = params.jobId as string;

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

  return (
    <ProtectedRoute roles={[UserRole.EMPLOYER]}>
      <section className="mx-auto max-w-6xl px-6 py-8">
        <h1 className="text-3xl font-bold">
          Applicants
        </h1>

        {isLoading ? (
          <p className="mt-6">
            Loading applicants...
          </p>
        ) : isError ? (
          <p className="mt-6">
            Failed to load applicants.
          </p>
        ) : (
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
        )}
      </section>
    </ProtectedRoute>
  );
};

export default ApplicantsPage;