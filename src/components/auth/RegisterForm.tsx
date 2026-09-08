"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import { registerSchema } from "@/schema/auth.schema";
import { registerUser } from "@/api/auth.api";
import {
  IRegisterData,
  UserRole,
} from "@/types/auth.types";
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
        response.message ||
          "Registered successfully"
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
    const {
      confirmPassword,
      ...registerData
    } = data;

    mutate(registerData);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full max-w-md flex-col gap-5"
    >
      <Input
        label="Name"
        type="text"
        placeholder="Enter your name"
        {...register("name")}
        error={errors.name?.message}
      />

      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        {...register("email")}
        error={errors.email?.message}
      />

      <Input
        label="Password"
        type="password"
        placeholder="Create a password"
        {...register("password")}
        error={errors.password?.message}
      />

      <Input
        label="Confirm Password"
        type="password"
        placeholder="Confirm your password"
        {...register("confirmPassword")}
        error={errors.confirmPassword?.message}
      />

      <div>
        <label className="mb-2 block text-sm font-medium text-white">
          Role
        </label>

        <select
          {...register("role")}
          className="w-full rounded-md border border-gray-600 bg-black p-3 text-white outline-none focus:border-gray-400"
        >
          <option value="">
            Select role
          </option>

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
        className="w-full cursor-pointer rounded-md bg-white py-3 font-medium text-black transition-all duration-100 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending
          ? "Registering..."
          : "Register"}
      </button>

      <p className="text-center text-sm text-gray-400">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-white transition-all duration-100 hover:opacity-80"
        >
          Login
        </Link>
      </p>
    </form>
  );
};

export default RegisterForm;