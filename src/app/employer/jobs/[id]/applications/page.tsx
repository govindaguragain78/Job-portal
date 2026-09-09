"use client";

import Link from "next/link";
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
      <Link
        href="/employer/jobs"
        className="mb-4 inline-block text-sm text-gray-400 transition-all duration-200 hover:text-white"
      >
        ← Back
      </Link>

      <h1 className="text-3xl font-bold">
        Applicants
      </h1>

      <p className="mt-2 text-gray-400">
        View and manage job applicants.
      </p>

      <div className="mt-6 space-y-4">
        {applications.length === 0 ? (
          <p className="text-gray-400">
            No applicants found.
          </p>
        ) : (
          applications.map((application) => (
            <div
              key={application._id}
              className="rounded-lg border border-gray-700 bg-black p-5 text-white"
            >
              <h2 className="text-xl font-semibold">
                {application.applicant?.name}
              </h2>

              <p className="mt-2 text-gray-400">
                {application.applicant?.email}
              </p>

              <p className="mt-3 text-sm text-gray-400">
                Status:{" "}
                <span className="font-medium text-white">
                  {application.status}
                </span>
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() =>
                    handleStatusChange(
                      application._id,
                      "SHORTLISTED"
                    )
                  }
                  className="rounded-md bg-white px-4 py-2 font-medium text-black transition-all duration-200 hover:opacity-90 disabled:opacity-50"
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
                  className="rounded-md border border-gray-500 px-4 py-2 transition-all duration-200 hover:border-red-500 hover:text-red-500 disabled:opacity-50"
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