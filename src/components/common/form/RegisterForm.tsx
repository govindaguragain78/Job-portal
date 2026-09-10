"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import Input from "@/components/common/ui/Input";
import Button from "@/components/common/ui/Button";
import { registerSchema } from "@/schema/auth.schema";
import { registerUser } from "@/api/auth.api";
import {
  IRegisterData,
  IRegisterRequest,
  UserRole,
} from "@/types/auth.types";

const RegisterForm = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IRegisterData>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: UserRole.JOB_SEEKER,
    },
    resolver: yupResolver(registerSchema),
  });

  //* register
  const {
    mutate,
    isPending,
  } = useMutation({
    mutationFn: registerUser,

    onSuccess: (data) => {
      toast.success(
        data?.message ?? "Registration successful"
      );

      router.push("/login");
    },

    onError: (error: Error) => {
      toast.error(
        error?.message ?? "Registration failed"
      );
    },
  });

  const onSubmit = (data: IRegisterData) => {
    const registerData: IRegisterRequest = {
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
    };

    mutate(registerData);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full max-w-md flex-col gap-5"
    >
      <Input
        register={register}
        id="name"
        label="Name"
        name="name"
        placeholder="Enter your name"
        error={errors?.name?.message}
        required
      />

      <Input
        register={register}
        id="email"
        label="Email"
        name="email"
        placeholder="Enter your email"
        type="email"
        error={errors?.email?.message}
        required
      />

      <Input
        register={register}
        id="password"
        label="Password"
        name="password"
        placeholder="Enter your password"
        type="password"
        error={errors?.password?.message}
        required
      />

      <Input
        register={register}
        id="confirmPassword"
        label="Confirm Password"
        name="confirmPassword"
        placeholder="Confirm your password"
        type="password"
        error={errors?.confirmPassword?.message}
        required
      />

      <div className="flex flex-col gap-2">
        <label
          htmlFor="role"
          className="text-sm font-medium text-white"
        >
          Role
        </label>

        <select
          {...register("role")}
          id="role"
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-3 text-black outline-none focus:border-gray-500"
        >
          <option value={UserRole.JOB_SEEKER}>
            Job Seeker
          </option>

          <option value={UserRole.EMPLOYER}>
            Employer
          </option>
        </select>

        <small className="h-3 -mt-0.5 text-red-500">
          {errors?.role?.message}
        </small>
      </div>

      <div className="mt-3">
        <Button
          type="submit"
          label={
            isPending
              ? "Registering..."
              : "Register"
          }
          disabled={isPending}
        />
      </div>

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