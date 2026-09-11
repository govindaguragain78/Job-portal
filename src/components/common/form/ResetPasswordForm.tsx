"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import { resetPassword } from "@/api/auth.api";
import Button from "@/components/common/ui/Button";

const ResetPasswordForm = () => {
  const params = useParams();
  const router = useRouter();

  const token = params.token as string;

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: () => resetPassword(token, password),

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
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5"
    >
      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-white"
        >
          New Password
        </label>

        <input
          id="password"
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
        <label
          htmlFor="confirmPassword"
          className="mb-2 block text-sm font-medium text-white"
        >
          Confirm Password
        </label>

        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(e.target.value)
          }
          className="w-full rounded-md border border-gray-300 bg-white p-3 text-black outline-none placeholder:text-gray-500 focus:border-gray-500"
          placeholder="Confirm new password"
        />
      </div>

      <Button
        type="submit"
        label={
          isPending
            ? "Resetting..."
            : "Reset Password"
        }
        disabled={isPending}
      />
    </form>
  );
};

export default ResetPasswordForm;