"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import {
  createCompany,
  updateCompany,
} from "@/api/company.api";
import { companySchema } from "@/schema/company.schema";
import { ICompanyData } from "@/types/company.types";
import Input from "@/components/common/ui/Input";

interface IProps {
  company?: ICompanyData;
}

const CompanyForm = ({ company }: IProps) => {
  const queryClient = useQueryClient();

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

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-6 max-w-xl space-y-4 rounded-lg border border-gray-700 bg-black p-6"
    >
      <Input<ICompanyData>
        name="name"
        id="name"
        label="Company Name"
        register={register}
        error={errors.name?.message}
      />

      <Input<ICompanyData>
        name="description"
        id="description"
        label="Description"
        placeholder="Enter company description"
        register={register}
        error={errors.description?.message}
        multiline
      />

      <Input<ICompanyData>
        name="location"
        id="location"
        label="Location"
        placeholder="Enter company location"
        register={register}
        error={errors.location?.message}
      />

      <Input<ICompanyData>
        name="website"
        id="website"
        label="Website"
        placeholder="https://example.com"
        register={register}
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
  );
};

export default CompanyForm;