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
    <section className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold">
          Forgot Password
        </h1>

        <p className="mt-2 text-gray-600">
          Enter your email and we&apos;ll send you a
          password reset link.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-4"
        >
          <div>
            <label className="mb-1 block">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full border p-2"
              placeholder="Enter your email"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-black p-2 text-white"
          >
            {isPending
              ? "Sending..."
              : "Send Reset Link"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-medium text-black"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
};

export default ForgotPasswordPage;