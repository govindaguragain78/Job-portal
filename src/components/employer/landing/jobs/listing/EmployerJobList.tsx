"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";

import {
  deleteJob,
  getEmployerJobs,
} from "@/api/jobs.api";
import { IJob } from "@/types/job.types";
import EmployerJobCard from "./EmployerJobCard";

const EmployerJobList = () => {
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

  if (jobs.length === 0) {
    return (
      <p className="mt-6 text-gray-400">
        No jobs created yet.
      </p>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      {jobs.map((job) => (
        <EmployerJobCard
          key={job._id}
          job={job}
          onDelete={removeJob}
          isDeleting={isDeleting}
        />
      ))}
    </div>
  );
};

export default EmployerJobList;