"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import { forgotPassword } from "@/api/auth.api";
import Button from "@/components/common/ui/Button";

const ForgotPasswordForm = () => {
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
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5"
    >
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-white"
        >
          Email
        </label>

        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border border-gray-300 bg-white p-3 text-black outline-none placeholder:text-gray-500 focus:border-gray-500"
          placeholder="Enter your email"
        />
      </div>

      <Button
        type="submit"
        label={isPending ? "Sending..." : "Send Reset Link"}
        disabled={isPending}
      />
    </form>
  );
};

export default ForgotPasswordForm;