"use client";

import Link from "next/link";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import { forgotPassword } from "@/api/auth.api";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: forgotPassword,

    onSuccess: (response) => {
      toast.success(
        response.message ||
          "Password reset link sent to your email"
      );
    },

    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Failed to send reset link"
        );
      } else {
        toast.error("Failed to send reset link");
      }
    },
  });

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!email) {
      toast.error("Email is required");
      return;
    }

    mutate(email);
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <section className="w-full max-w-md rounded-lg border border-gray-700 bg-black p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-400">
            PASSWORD RECOVERY
          </p>

          <h1 className="mt-2 text-3xl font-bold text-white">
            Forgot Password
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Enter your email and we&apos;ll send you a
            password reset link.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full rounded-md border border-gray-300 bg-white p-3 text-black outline-none placeholder:text-gray-500 focus:border-gray-500"
              placeholder="Enter your email"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-md bg-white py-3 font-bold text-black transition-all duration-100 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending
              ? "Sending..."
              : "Send Reset Link"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-gray-400">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-medium text-white hover:underline"
          >
            Login
          </Link>
        </p>
      </section>
    </main>
  );
};

export default ForgotPasswordPage;