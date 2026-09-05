"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";

import { useAuth } from "@/contexts/auth.context";
import { UserRole } from "@/types/auth.types";
import { logoutUser } from "@/api/auth.api";

const Navbar = () => {
  const { user } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: logout, isPending } = useMutation({
    mutationFn: logoutUser,

    onSuccess: () => {
      toast.success("Logged out successfully");

      // Go to home page first
      router.replace("/");

      // Then clear logged-in user
      setTimeout(() => {
        queryClient.setQueryData(["profile"], null);
      }, 100);
    },

    onError: () => {
      toast.error("Failed to logout");
    },
  });

  return (
    <nav className="border-b border-gray-200 bg-white text-black">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-bold text-black"
        >
          Job Portal
        </Link>

        <div className="flex items-center gap-6 text-gray-700">
          <Link href="/jobs">
            Jobs
          </Link>

          {/* Logged out */}
          {!user && (
            <>
              <Link href="/login">
                Login
              </Link>

              <Link href="/register">
                Register
              </Link>
            </>
          )}

          {/* Job Seeker */}
          {user?.role === UserRole.JOB_SEEKER && (
            <>
              <Link href="/profile">
                Profile
              </Link>

              <Link href="/applications">
                My Applications
              </Link>
            </>
          )}

          {/* Employer */}
          {user?.role === UserRole.EMPLOYER && (
            <Link href="/employer/dashboard">
              Dashboard
            </Link>
          )}

          {/* Logout */}
          {user && (
            <button
              type="button"
              onClick={() => logout()}
              disabled={isPending}
              className="cursor-pointer"
            >
              {isPending
                ? "Logging out..."
                : "Logout"}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;