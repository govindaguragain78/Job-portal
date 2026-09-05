"use client";

import { useParams } from "next/navigation";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";

import {
  getJobApplicants,
  updateApplicationStatus,
} from "@/api/application.api";

import {
  IApplication,
  ApplicationStatus,
} from "@/types/application.types";

const ApplicantsPage = () => {
  const params = useParams();
  const queryClient = useQueryClient();

  const jobId = params.jobId as string;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["applicants", jobId],
    queryFn: () => getJobApplicants(jobId),
  });

  const applications: IApplication[] =
    data?.data?.applications ||
    data?.data ||
    [];

  const { mutate, isPending } = useMutation({
    mutationFn: updateApplicationStatus,

    onSuccess: () => {
      toast.success("Status updated");

      queryClient.invalidateQueries({
        queryKey: ["applicants", jobId],
      });
    },

    onError: () => {
      toast.error("Failed to update status");
    },
  });

  const changeStatus = (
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
          <p>No applicants yet.</p>
        ) : (
          applications.map((application) => (
            <div
              key={application._id}
              className="border border-gray-200 bg-white p-5 text-black"
            >
              <h2 className="text-xl font-semibold">
                {application.applicant?.name}
              </h2>

              <p>
                {application.applicant?.email}
              </p>

              <p className="mt-2">
                Status: {application.status}
              </p>

              <div className="mt-4 flex gap-3">
                <button
                  disabled={isPending}
                  onClick={() =>
                    changeStatus(
                      application._id,
                      "SHORTLISTED"
                    )
                  }
                  className="border px-3 py-2"
                >
                  Shortlist
                </button>

                <button
                  disabled={isPending}
                  onClick={() =>
                    changeStatus(
                      application._id,
                      "REJECTED"
                    )
                  }
                  className="border px-3 py-2"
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

export default ApplicantsPage;