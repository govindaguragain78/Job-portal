"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import Input from "@/components/common/ui/Input";
import Button from "@/components/common/ui/Button";
import { loginSchema } from "@/schema/auth.schema";
import { ILoginData } from "@/types/auth.types";
import { useAuth } from "@/contexts/auth.context";

const LoginForm = () => {
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ILoginData>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: ILoginData) => {
    await login(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full max-w-md flex-col gap-5"
    >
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

      <div className="text-right">
        <Link
          href="/forgot-password"
          className="text-sm text-gray-400 transition-all duration-100 hover:text-white"
        >
          Forgot Password?
        </Link>
      </div>

      <div className="mt-3">
        <Button
          type="submit"
          label="Login"
        />
      </div>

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