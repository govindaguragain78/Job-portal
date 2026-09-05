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
      <h1 className="mb-6 text-3xl font-bold">
        Post Job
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

          {errors.jobType && (
            <p className="mt-1 text-sm text-red-500">
              {errors.jobType.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="bg-black px-5 py-2 text-white"
        >
          {isPending ? "Posting..." : "Post Job"}
        </button>
      </form>
    </section>
  );
};

export default CreateJobPage;