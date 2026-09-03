"use client";

import axios from "axios";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { registerSchema } from "@/schema/auth.schema";
import { registerUser } from "@/api/auth.api";
import { IRegisterData, UserRole } from "@/types/auth.types";
import toast from "react-hot-toast";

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
      toast.success(response.message || "Registered successfully");
      reset();
    },

onError: (error: unknown) => {
  if (axios.isAxiosError(error)) {
    toast.error(
      error.response?.data?.message || "Registration failed"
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
      <div>
        <label>Name</label>

        <input
          type="text"
          {...register("name")}
          className="w-full border p-2"
        />

        {errors.name && (
          <p className="text-sm text-red-500">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label>Email</label>

        <input
          type="email"
          {...register("email")}
          className="w-full border p-2"
        />

        {errors.email && (
          <p className="text-sm text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label>Password</label>

        <input
          type="password"
          {...register("password")}
          className="w-full border p-2"
        />

        {errors.password && (
          <p className="text-sm text-red-500">
            {errors.password.message}
          </p>
        )}
      </div>

      <div>
        <label>Role</label>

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
          <p className="text-sm text-red-500">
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
    </form>
  );
};

export default RegisterForm;