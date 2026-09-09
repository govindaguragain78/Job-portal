"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import { createJob } from "@/api/jobs.api";
import { jobSchema } from "@/schema/job.schema";
import { ICreateJobData } from "@/types/job.types";
import Input from "@/components/common/form/Input";

const CreateJobPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ICreateJobData>({
    resolver: yupResolver(jobSchema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: createJob,

    onSuccess: (response) => {
      toast.success(
        response.message || "Job created successfully"
      );

      reset();
    },

    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Failed to create job"
        );
      } else {
        toast.error("Failed to create job");
      }
    },
  });

  const onSubmit = (data: ICreateJobData) => {
    mutate(data);
  };

  return (
    <section>
      <h1 className="text-3xl font-bold">
        Post Job
      </h1>

      <p className="mt-2 text-gray-400">
        Create a new job for your company.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 max-w-xl space-y-4 rounded-lg border border-gray-700 bg-black p-6"
      >
        <Input
          label="Job Title"
          placeholder="Enter job title"
          {...register("title")}
          error={errors.title?.message}
        />

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Description
          </label>

          <textarea
            {...register("description")}
            className="min-h-32 w-full rounded-md border border-gray-300 bg-white p-3 text-black outline-none focus:border-gray-500"
            placeholder="Enter job description"
          />

          {errors.description && (
            <p className="mt-1 text-sm text-red-500">
              {errors.description.message}
            </p>
          )}
        </div>

        <Input
          label="Location"
          placeholder="Enter job location"
          {...register("location")}
          error={errors.location?.message}
        />

        <Input
          label="Salary"
          type="number"
          placeholder="Enter salary"
          {...register("salary", {
            valueAsNumber: true,
          })}
          error={errors.salary?.message}
        />

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Job Type
          </label>

          <select
            {...register("jobType")}
            className="w-full rounded-md border border-gray-300 bg-white p-3 text-black outline-none focus:border-gray-500"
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

          {errors.jobType && (
            <p className="mt-1 text-sm text-red-500">
              {errors.jobType.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-white px-5 py-3 font-bold text-black transition-all duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Posting..." : "Post Job"}
        </button>
      </form>
    </section>
  );
};

export default CreateJobPage;