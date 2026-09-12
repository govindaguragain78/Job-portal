"use client";

import React from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import AuthContext from "@/contexts/auth.context";
import {
  getProfile,
  loginUser,
  logoutUser,
} from "@/api/auth.api";
import { UserRole } from "@/types/auth.types";

const AuthProvider = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    data,
    isLoading: profileLoading,
  } = useQuery({
    queryFn: getProfile,
    queryKey: ["profile"],
    retry: false,
  });

  //* login
  const {
    mutate: loginMutate,
    isPending: loginPending,
  } = useMutation({
    mutationFn: loginUser,

    onSuccess: (data) => {
      toast.success(
        data?.message ?? "Login successful"
      );

      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });

      if (
        data?.data?.role ===
        UserRole.EMPLOYER
      ) {
        router.replace(
          "/employer/dashboard"
        );
      } else {
        router.replace("/jobs");
      }
    },

    onError: (error: Error) => {
      toast.error(
        error?.message ?? "Login failed"
      );
    },
  });

  //* logout
  const {
    mutate: logoutMutate,
    isPending: logoutPending,
  } = useMutation({
    mutationFn: logoutUser,

    onSuccess: async (data) => {
      toast.success(
        data?.message ?? "Logout successful"
      );

      await queryClient.cancelQueries({
        queryKey: ["profile"],
      });

      // First leave the protected page
      router.replace("/");

      // Then clear the logged-in user
      setTimeout(() => {
        queryClient.setQueryData(
          ["profile"],
          null
        );
      }, 300);
    },

    onError: (error: Error) => {
      toast.error(
        error?.message ?? "Logout failed"
      );
    },
  });

  return (
    <AuthContext.Provider
      value={{
        user: data?.data ?? null,

        isLoading:
          !!profileLoading ||
          !!loginPending ||
          !!logoutPending,

        login: loginMutate,
        logout: logoutMutate,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;