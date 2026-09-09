"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import {
  createCompany,
  getCompany,
  updateCompany,
} from "@/api/company.api";
import { companySchema } from "@/schema/company.schema";
import { ICompanyData } from "@/types/company.types";
import Input from "@/components/common/form/Input";

const CompanyPage = () => {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["company"],
    queryFn: getCompany,
    retry: false,
  });

  const company = data?.data;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ICompanyData>({
    resolver: yupResolver(companySchema),
  });

  useEffect(() => {
    if (company) {
      reset({
        name: company.name || "",
        description: company.description || "",
        location: company.location || "",
        website: company.website || "",
      });
    }
  }, [company, reset]);

  const { mutate, isPending } = useMutation({
    mutationFn: (formData: ICompanyData) =>
      company
        ? updateCompany(formData)
        : createCompany(formData),

    onSuccess: () => {
      toast.success(
        company
          ? "Company updated successfully"
          : "Company created successfully"
      );

      queryClient.invalidateQueries({
        queryKey: ["company"],
      });
    },

    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Failed to save company"
        );
      } else {
        toast.error("Failed to save company");
      }
    },
  });

  const onSubmit = (formData: ICompanyData) => {
    mutate(formData);
  };

  if (isLoading) {
    return <p>Loading company...</p>;
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">
        Company
      </h1>

      <p className="mt-2 text-gray-400">
        {company
          ? "Update your company information."
          : "Create your company before posting jobs."}
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 max-w-xl space-y-4 rounded-lg border border-gray-700 bg-black p-6"
      >
        <Input
          label="Company Name"
          {...register("name")}
          error={errors.name?.message}
        />

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Description
          </label>

          <textarea
            {...register("description")}
            className="min-h-32 w-full rounded-md border border-gray-300 bg-white p-3 text-black outline-none focus:border-gray-500"
            placeholder="Enter company description"
          />

          {errors.description && (
            <p className="mt-1 text-sm text-red-500">
              {errors.description.message}
            </p>
          )}
        </div>

        <Input
          label="Location"
          placeholder="Enter company location"
          {...register("location")}
          error={errors.location?.message}
        />

        <Input
          label="Website"
          placeholder="https://example.com"
          {...register("website")}
          error={errors.website?.message}
        />

        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-white px-5 py-3 font-bold text-black transition-all duration-100 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending
            ? "Saving..."
            : company
            ? "Update Company"
            : "Create Company"}
        </button>
      </form>
    </section>
  );
};

export default CompanyPage;