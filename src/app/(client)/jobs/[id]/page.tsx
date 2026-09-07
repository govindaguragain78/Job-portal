"use client";

import { useParams, useRouter } from "next/navigation";
import {
  useMutation,
  useQuery,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import axios from "axios";

import { getSingleJob } from "@/api/jobs.api";
import {
  applyForJob,
  getMyApplications,
} from "@/api/application.api";
import { useAuth } from "@/contexts/auth.context";
import { UserRole } from "@/types/auth.types";
import { IApplication } from "@/types/application.types";

const JobDetailsPage = () => {
  const params = useParams();
  const router = useRouter();

  const {
    user,
    isLoading: authLoading,
  } = useAuth();

  const jobId = params.id as string;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["job", jobId],
    queryFn: () => getSingleJob(jobId),
  });

  const {
    data: applicationsData,
    refetch: refetchApplications,
  } = useQuery({
    queryKey: ["my-applications"],
    queryFn: getMyApplications,
    enabled:
      !authLoading &&
      user?.role === UserRole.JOB_SEEKER,
  });

  const applications: IApplication[] =
    applicationsData?.data || [];

  const alreadyApplied = applications.some(
    (application) =>
      application.job?._id === jobId
  );

  const { mutate, isPending } = useMutation({
    mutationFn: applyForJob,

    onSuccess: async (response) => {
      toast.success(
        response.message ||
          "Applied successfully"
      );

      await refetchApplications();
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

  const handleApply = () => {
    if (!user) {
      router.push("/login");
      return;
    }

    if (user.role !== UserRole.JOB_SEEKER) {
      toast.error(
        "Only Job Seekers can apply for jobs"
      );
      return;
    }

    if (alreadyApplied) {
      return;
    }

    mutate(jobId);
  };

  const job = data?.data;

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-10 text-white">
        Loading job...
      </div>
    );
  }

  if (isError || !job) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-10 text-white">
        Failed to load job.
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-10">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-gray-400">
          {job.company?.name}
        </p>

        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          {job.title}
        </h1>

        <p className="mt-3 max-w-2xl text-gray-400">
          View the job information below and apply if this opportunity matches your skills.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-gray-700 bg-black p-4">
          <p className="text-sm text-gray-400">
            Location
          </p>

          <p className="mt-2 font-medium text-white">
            {job.location}
          </p>
        </div>

        <div className="rounded-lg border border-gray-700 bg-black p-4">
          <p className="text-sm text-gray-400">
            Job Type
          </p>

          <p className="mt-2 font-medium text-white">
            {job.jobType}
          </p>
        </div>

        <div className="rounded-lg border border-gray-700 bg-black p-4">
          <p className="text-sm text-gray-400">
            Salary
          </p>

          <p className="mt-2 font-medium text-white">
            {job.salary
              ? job.salary
              : "Not specified"}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-gray-700 bg-black p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-white">
          Job Description
        </h2>

        <div className="mt-4 h-px bg-gray-700" />

        <p className="mt-5 whitespace-pre-line leading-7 text-gray-300">
          {job.description}
        </p>

        {user?.role !== UserRole.EMPLOYER && (
          <div className="mt-8 border-t border-gray-700 pt-6">
            <button
              type="button"
              onClick={handleApply}
              disabled={
                isPending ||
                alreadyApplied
              }
              className="rounded-md bg-white px-7 py-3 font-medium text-black transition-all duration-200 hover:scale-105 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {alreadyApplied
                ? "Already Applied"
                : isPending
                ? "Applying..."
                : "Apply Now"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default JobDetailsPage;