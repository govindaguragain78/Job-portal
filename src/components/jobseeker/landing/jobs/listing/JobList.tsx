"use client";

import { useQuery } from "@tanstack/react-query";

import { getAllJobs } from "@/api/jobs.api";
import { IJob } from "@/types/job.types";
import JobCard from "./JobCard";

interface IProps {
  search: string;
  location: string;
  jobType: string;
}

const JobList = ({
  search,
  location,
  jobType,
}: IProps) => {
  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: [
      "jobs",
      search,
      location,
      jobType,
    ],
    queryFn: () =>
      getAllJobs({
        search,
        location,
        jobType,
      }),
  });

  const jobs: IJob[] =
    data?.data?.jobs || [];

  if (isLoading) {
    return (
      <p className="mt-8 text-white">
        Loading jobs...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="mt-8 text-white">
        Failed to load jobs.
      </p>
    );
  }

  if (jobs.length === 0) {
    return (
      <p className="mt-8 text-white">
        No jobs found.
      </p>
    );
  }

  return (
    <div className="mt-8 space-y-5">
      {jobs.map((job) => (
        <JobCard
          key={job._id}
          job={job}
        />
      ))}
    </div>
  );
};

export default JobList;