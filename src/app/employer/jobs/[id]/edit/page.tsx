"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  useMutation,
  useQuery,
} from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import {
  getSingleJob,
  updateJob,
} from "@/api/jobs.api";
import { jobSchema } from "@/schema/job.schema";
import { ICreateJobData } from "@/types/job.types";
import Input from "@/components/common/form/Input";

const EditJobPage = () => {
  const params = useParams();
  const jobId = params.id as string;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ICreateJobData>({
    resolver: yupResolver(jobSchema),
  });

  const { data, isLoading } = useQuery({
    queryKey: ["job", jobId],
    queryFn: () => getSingleJob(jobId),
  });

  useEffect(() => {
    if (data?.data) {
      reset({
        title: data.data.title,
        description: data.data.description,
        location: data.data.location,
        salary: data.data.salary,
        jobType: data.data.jobType,
      });
    }
  }, [data, reset]);

  const { mutate, isPending } = useMutation({
    mutationFn: updateJob,

    onSuccess: (response) => {
      toast.success(
        response.message || "Job updated successfully"
      );
    },

    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Failed to update job"
        );
      } else {
        toast.error("Failed to update job");
      }
    },
  });

  const onSubmit = (data: ICreateJobData) => {
    mutate({
      id: jobId,
      data,
    });
  };

  if (isLoading) {
    return <p>Loading job...</p>;
  }

  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">
        Edit Job
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-xl space-y-4"
      >
        <Input
          label="Job Title"
          {...register("title")}
          error={errors.title?.message}
        />

        <div>
          <label className="mb-1 block">
            Description
          </label>

          <textarea
            {...register("description")}
            className="min-h-32 w-full border p-2"
          />

          {errors.description && (
            <p className="mt-1 text-sm text-red-500">
              {errors.description.message}
            </p>
          )}
        </div>

        <Input
          label="Location"
          {...register("location")}
          error={errors.location?.message}
        />

        <Input
          label="Salary"
          type="number"
          {...register("salary", {
            valueAsNumber: true,
          })}
          error={errors.salary?.message}
        />

        <div>
          <label className="mb-1 block">
            Job Type
          </label>

          <select
            {...register("jobType")}
            className="w-full border p-2"
          >
            <option value="">
              Select job type
            </option>

            <option value="Full Time">
              Full Time
            </option>

            <option value="Part Time">
              Part Time
            </option>

            <option value="Internship">
              Internship
            </option>

            <option value="Contract">
              Contract
            </option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="bg-black px-5 py-2 text-white"
        >
          {isPending ? "Updating..." : "Update Job"}
        </button>
      </form>
    </section>
  );
};

export default EditJobPage;