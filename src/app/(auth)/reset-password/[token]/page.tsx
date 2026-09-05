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
    <section className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold">
          Reset Password
        </h1>

        <p className="mt-2 text-gray-600">
          Enter your new password below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-4"
        >
          <div>
            <label className="mb-1 block">
              New Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full border p-2"
              placeholder="Enter new password"
            />
          </div>

          <div>
            <label className="mb-1 block">
              Confirm Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              className="w-full border p-2"
              placeholder="Confirm new password"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-black p-2 text-white"
          >
            {isPending
              ? "Resetting..."
              : "Reset Password"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ResetPasswordPage;