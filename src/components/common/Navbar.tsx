"use client";

import Link from "next/link";

import { useAuth } from "@/contexts/auth.context";
import { UserRole } from "@/types/auth.types";

const Navbar = () => {
  const {
    user,
    logout,
    isLoading,
  } = useAuth();

  return (
    <nav className="border-b border-gray-200 bg-white text-black">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="text-xl font-bold text-black"
        >
          Job Portal
        </Link>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-700 md:gap-6">
          <Link href="/jobs">
            Jobs
          </Link>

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

          {user?.role === UserRole.EMPLOYER && (
            <Link href="/employer/dashboard">
              Dashboard
            </Link>
          )}

          {user && (
            <button
              type="button"
              onClick={() => logout()}
              disabled={isLoading}
              className="cursor-pointer"
            >
              {isLoading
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