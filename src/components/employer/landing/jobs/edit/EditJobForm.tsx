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
import Input from "@/components/common/ui/Input";

const EditJobForm = () => {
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

  const onSubmit = (formData: ICreateJobData) => {
    mutate({
      id: jobId,
      data: formData,
    });
  };

  if (isLoading) {
    return <p>Loading job...</p>;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-5 max-w-lg space-y-4 rounded-lg border border-gray-700 bg-black p-5"
    >
      <Input<ICreateJobData>
        name="title"
        id="title"
        label="Job Title"
        register={register}
        error={errors.title?.message}
      />

      <Input<ICreateJobData>
        name="description"
        id="description"
        label="Description"
        register={register}
        error={errors.description?.message}
        multiline
      />

      <Input<ICreateJobData>
        name="location"
        id="location"
        label="Location"
        register={register}
        error={errors.location?.message}
      />

      <Input<ICreateJobData>
        name="salary"
        id="salary"
        label="Salary"
        type="number"
        register={register}
        registerOptions={{
          valueAsNumber: true,
        }}
        error={errors.salary?.message}
      />

      <div>
        <label
          htmlFor="jobType"
          className="mb-2 block text-sm font-medium text-white"
        >
          Job Type
        </label>

        <select
          id="jobType"
          {...register("jobType")}
          className="w-full rounded-md border border-gray-300 bg-white p-2 text-black outline-none focus:border-gray-500"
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
        className="rounded-md bg-white px-5 py-2 font-bold text-black transition-all duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending
          ? "Updating..."
          : "Update Job"}
      </button>
    </form>
  );
};

export default EditJobForm;