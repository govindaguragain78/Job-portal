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

  const linkStyle =
    "rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-800 transition-all duration-200 hover:bg-gray-200";

  return (
    <nav className="border-b border-gray-200 bg-white text-black">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="text-xl font-bold text-black"
        >
          Job Portal
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/jobs"
            className={linkStyle}
          >
            Jobs
          </Link>

          {!user && (
            <>
              <Link
                href="/login"
                className={linkStyle}
              >
                Login
              </Link>

              <Link
                href="/register"
                className={linkStyle}
              >
                Register
              </Link>
            </>
          )}

          {user?.role === UserRole.JOB_SEEKER && (
            <>
              <Link
                href="/profile"
                className={linkStyle}
              >
                Profile
              </Link>

              <Link
                href="/applications"
                className={linkStyle}
              >
                My Applications
              </Link>
            </>
          )}

          {user?.role === UserRole.EMPLOYER && (
            <Link
              href="/employer/dashboard"
              className={linkStyle}
            >
              Dashboard
            </Link>
          )}

          {user && (
            <button
              type="button"
              onClick={() => logout()}
              disabled={isLoading}
              className="cursor-pointer rounded-md border border-gray-300 bg-gray-200 px-4 py-2 text-sm font-semibold text-black transition-all duration-200 hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-50"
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