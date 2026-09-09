"use client";

import {
  ComponentType,
  useEffect,
} from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { useAuth } from "@/contexts/auth.context";
import { UserRole } from "@/types/auth.types";

function withAuth<P extends object>(
  Component: ComponentType<P>,
  roles?: UserRole[]
) {
  return function ProtectedComponent(
    props: P
  ) {
    const {
      user,
      isLoading,
    } = useAuth();

    const router = useRouter();

    useEffect(() => {
      if (isLoading) {
        return;
      }

      if (!user) {
        router.replace("/login");
        toast.error("Login required");
        return;
      }

      if (
        roles &&
        !roles.includes(user.role)
      ) {
        router.replace("/");
        toast.error(
          "You cannot access this resource"
        );
      }
    }, [
      isLoading,
      router,
      user,
    ]);

    if (isLoading) {
      return (
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-white">
            Loading...
          </p>
        </div>
      );
    }

    if (!user) {
      return null;
    }

    if (
      roles &&
      !roles.includes(user.role)
    ) {
      return null;
    }

    return <Component {...props} />;
  };
}

export default withAuth;