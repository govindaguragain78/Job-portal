"use client";

import { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";

import AuthContext from "@/contexts/auth.context";
import { getProfile } from "@/api/auth.api";
import { IUser } from "@/types/auth.types";

const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { data, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
    retry: false,
  });

  const user: IUser | null = data?.data || null;

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;