"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

import { getAllJobs } from "@/api/jobs.api";
import { IJob } from "@/types/job.types";

const JobsPage = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["jobs"],
    queryFn: () => getAllJobs(),
  });

const jobs: IJob[] = data?.data?.jobs || [];

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10">
        Loading jobs...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10">
        Failed to load jobs.
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-6 text-3xl font-bold">
        Available Jobs
      </h1>

      <div className="space-y-4">
        {jobs.length === 0 ? (
          <p>No jobs found.</p>
        ) : (
          jobs.map((job) => (
            <div
              key={job._id}
              className="border border-gray-200 bg-white p-5 text-black"
            >
              <h2 className="text-xl font-semibold">
                {job.title}
              </h2>

              <p className="mt-1 text-gray-600">
                {job.company?.name}
              </p>

              <p className="mt-2">
                {job.location}
              </p>

              <p className="mt-1">
                {job.jobType}
              </p>

              {job.salary && (
                <p className="mt-1">
                  Salary: {job.salary}
                </p>
              )}

              <Link
                href={`/jobs/${job._id}`}
                className="mt-4 inline-block bg-black px-4 py-2 text-white"
              >
                View Details
              </Link>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default JobsPage;