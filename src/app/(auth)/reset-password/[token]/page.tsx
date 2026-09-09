"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import { resetPassword } from "@/api/auth.api";

const ResetPasswordPage = () => {
  const params = useParams();
  const router = useRouter();

  const token = params.token as string;

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: () =>
      resetPassword(token, password),

    onSuccess: (response) => {
      toast.success(
        response.message ||
          "Password reset successfully"
      );

      router.push("/login");
    },

    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Failed to reset password"
        );
      } else {
        toast.error("Failed to reset password");
      }
    },
  });

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (password.length < 6) {
      toast.error(
        "Password must be at least 6 characters"
      );
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    mutate();
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <section className="w-full max-w-md rounded-lg border border-gray-700 bg-black p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-400">
            PASSWORD RECOVERY
          </p>

          <h1 className="mt-2 text-3xl font-bold text-white">
            Reset Password
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Enter your new password below.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              New Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full rounded-md border border-gray-300 bg-white p-3 text-black outline-none placeholder:text-gray-500 focus:border-gray-500"
              placeholder="Enter new password"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Confirm Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              className="w-full rounded-md border border-gray-300 bg-white p-3 text-black outline-none placeholder:text-gray-500 focus:border-gray-500"
              placeholder="Confirm new password"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-md bg-white py-3 font-bold text-black transition-all duration-100 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending
              ? "Resetting..."
              : "Reset Password"}
          </button>
        </form>
      </section>
    </main>
  );
};

export default ResetPasswordPage;