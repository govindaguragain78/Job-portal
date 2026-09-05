"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { getEmployerJobs } from "@/api/jobs.api";
import { IJob } from "@/types/job.types";

const EmployerJobsPage = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["employer-jobs"],
    queryFn: getEmployerJobs,
  });

  const jobs: IJob[] =
    data?.data?.jobs || data?.data || [];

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

              <p>
                {job.jobType}
              </p>

              <div className="mt-4 flex gap-4">
                <Link
                  href={`/employer/jobs/${job._id}/edit`}
                  className="border px-4 py-2"
                >
                  Edit
                </Link>

                <Link
                  href={`/employer/applicants/${job._id}`}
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