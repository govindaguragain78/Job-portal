"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import { registerSchema } from "@/schema/auth.schema";
import { registerUser } from "@/api/auth.api";
import { IRegisterData, UserRole } from "@/types/auth.types";
import Input from "@/components/common/form/Input";

const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<IRegisterData>({
    resolver: yupResolver(registerSchema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: registerUser,

    onSuccess: (response) => {
      toast.success(
        response.message || "Registered successfully"
      );
      reset();
    },

    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Registration failed"
        );
      } else {
        toast.error("Registration failed");
      }
    },
  });

  const onSubmit = (data: IRegisterData) => {
    mutate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md space-y-4"
    >
      <Input
        label="Name"
        type="text"
        {...register("name")}
        error={errors.name?.message}
      />

      <Input
        label="Email"
        type="email"
        {...register("email")}
        error={errors.email?.message}
      />

      <Input
        label="Password"
        type="password"
        {...register("password")}
        error={errors.password?.message}
      />

      <div>
        <label className="mb-1 block">
          Role
        </label>

        <select
          {...register("role")}
          className="w-full border p-2"
        >
          <option value="">Select role</option>

          <option value={UserRole.JOB_SEEKER}>
            Job Seeker
          </option>

          <option value={UserRole.EMPLOYER}>
            Employer
          </option>
        </select>

        {errors.role && (
          <p className="mt-1 text-sm text-red-500">
            {errors.role.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-black p-2 text-white"
      >
        {isPending ? "Registering..." : "Register"}
      </button>

      <p className="text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-black"
        >
          Login
        </Link>
      </p>
    </form>
  );
};

export default RegisterForm;