"use client";

import Link from "next/link";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";

import {
  getEmployerJobs,
  deleteJob,
} from "@/api/jobs.api";
import { IJob } from "@/types/job.types";

const EmployerJobsPage = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["employer-jobs"],
    queryFn: getEmployerJobs,
  });

  const jobs: IJob[] =
    data?.data?.jobs || data?.data || [];

  const {
    mutate: removeJob,
    isPending: isDeleting,
  } = useMutation({
    mutationFn: deleteJob,

    onSuccess: () => {
      toast.success("Job deleted successfully");

      queryClient.invalidateQueries({
        queryKey: ["employer-jobs"],
      });
    },

    onError: () => {
      toast.error("Failed to delete job");
    },
  });

  if (isLoading) {
    return <p>Loading jobs...</p>;
  }

  if (isError) {
    return <p>Failed to load jobs.</p>;
  }

  return (
    <section>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          My Jobs
        </h1>

        <Link
          href="/employer/jobs/create"
          className="bg-black px-4 py-2 text-white"
        >
          Post Job
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {jobs.length === 0 ? (
          <p>No jobs created yet.</p>
        ) : (
          jobs.map((job) => (
            <div
              key={job._id}
              className="border border-gray-200 bg-white p-5 text-black"
            >
              <h2 className="text-xl font-semibold">
                {job.title}
              </h2>

              <p className="mt-2">
                {job.location}
              </p>

              <p>{job.jobType}</p>

              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  href={`/employer/jobs/${job._id}/edit`}
                  className="border px-4 py-2"
                >
                  Edit
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    removeJob(job._id)
                  }
                  disabled={isDeleting}
                  className="border px-4 py-2 disabled:opacity-50"
                >
                  {isDeleting
                    ? "Deleting..."
                    : "Delete"}
                </button>

                <Link
                  href={`/employer/jobs/${job._id}/applications`}
                  className="bg-black px-4 py-2 text-white"
                >
                  Applicants
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default EmployerJobsPage;