"use client";

import { ReactNode, useEffect } from "react";
import {
  usePathname,
  useRouter,
} from "next/navigation";

import { useAuth } from "@/contexts/auth.context";
import { UserRole } from "@/types/auth.types";

interface ProtectedRouteProps {
  children: ReactNode;
  roles?: UserRole[];
}

const ProtectedRoute = ({
  children,
  roles,
}: ProtectedRouteProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      if (pathname !== "/") {
        router.replace("/login");
      }

      return;
    }

    if (roles && !roles.includes(user.role)) {
      router.replace("/");
    }
  }, [
    user,
    isLoading,
    roles,
    router,
    pathname,
  ]);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return null;
  }

  if (roles && !roles.includes(user.role)) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;