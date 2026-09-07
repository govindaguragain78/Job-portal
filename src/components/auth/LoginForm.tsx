"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import { loginSchema } from "@/schema/auth.schema";
import {
  loginUser,
  getProfile,
} from "@/api/auth.api";
import {
  ILoginData,
  UserRole,
} from "@/types/auth.types";
import Input from "@/components/common/form/Input";

const LoginForm = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ILoginData>({
    resolver: yupResolver(loginSchema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: loginUser,

    onSuccess: async (response) => {
      toast.success(
        response.message || "Login successful"
      );

      const profileResponse = await getProfile();

      queryClient.setQueryData(
        ["profile"],
        profileResponse
      );

      const user = profileResponse.data;

      if (user.role === UserRole.EMPLOYER) {
        router.push("/employer/dashboard");
      } else {
        router.push("/jobs");
      }
    },

    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Login failed"
        );
      } else {
        toast.error("Login failed");
      }
    },
  });

  const onSubmit = (data: ILoginData) => {
    mutate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full max-w-md flex-col gap-5"
    >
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
  placeholder="Enter your password"
  {...register("password")}
  error={errors.password?.message}
/>

      <div className="-mt-2 text-right">
        <Link
          href="/forgot-password"
          className="text-sm text-gray-400 transition-all duration-100 hover:text-white"
        >
          Forgot Password?
        </Link>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full cursor-pointer rounded-md bg-white py-3 font-medium text-black transition-all duration-100 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending
          ? "Logging in..."
          : "Login"}
      </button>

      <p className="text-center text-sm text-gray-400">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-medium text-white transition-all duration-100 hover:opacity-80"
        >
          Register
        </Link>
      </p>
    </form>
  );
};

export default LoginForm;