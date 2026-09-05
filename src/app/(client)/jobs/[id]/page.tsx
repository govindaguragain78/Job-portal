"use client";

import { useParams } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import axios from "axios";

import { getSingleJob } from "@/api/jobs.api";
import { applyForJob } from "@/api/application.api";

const JobDetailsPage = () => {
  const params = useParams();
  const jobId = params.id as string;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["job", jobId],
    queryFn: () => getSingleJob(jobId),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: applyForJob,

    onSuccess: (response) => {
      toast.success(
        response.message || "Applied successfully"
      );
    },

    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Failed to apply"
        );
      } else {
        toast.error("Failed to apply");
      }
    },
  });

  const job = data?.data;

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10">
        Loading job...
      </div>
    );
  }

  if (isError || !job) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10">
        Failed to load job.
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">
        {job.title}
      </h1>

      <p className="mt-2 text-gray-600">
        {job.company?.name}
      </p>

      <p className="mt-4">
        {job.location}
      </p>

      <p className="mt-2">
        {job.jobType}
      </p>

      {job.salary && (
        <p className="mt-2">
          Salary: {job.salary}
        </p>
      )}

      <div className="mt-6">
        <h2 className="text-xl font-semibold">
          Description
        </h2>

        <p className="mt-2 text-gray-700">
          {job.description}
        </p>
      </div>

      <button
        onClick={() => mutate(jobId)}
        disabled={isPending}
        className="mt-6 bg-black px-5 py-2 text-white"
      >
        {isPending ? "Applying..." : "Apply Now"}
      </button>
    </section>
  );
};

export default JobDetailsPage;