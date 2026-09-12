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

import JobInfo from "./JobInfo";
import ApplyJobButton from "./ApplyJobButton";

const JobDetails = () => {
  const params = useParams();
  const router = useRouter();

  const {
    user,
    isLoading: authLoading,
  } = useAuth();

  const jobId = params.id as string;

  const {
    data,
    isLoading,
    isError,
  } = useQuery({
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

  const {
    mutate,
    isPending,
  } = useMutation({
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
      toast.error("Login required");
      router.push("/login");
      return;
    }

    if (
      user.role !== UserRole.JOB_SEEKER
    ) {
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
      <JobInfo job={job} />

      {user?.role !== UserRole.EMPLOYER && (
        <ApplyJobButton
          alreadyApplied={alreadyApplied}
          isPending={isPending}
          onApply={handleApply}
        />
      )}
    </section>
  );
};

export default JobDetails;