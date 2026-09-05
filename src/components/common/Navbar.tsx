"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/auth.context";
import { UserRole } from "@/types/auth.types";

const Navbar = () => {
  const { user } = useAuth();

  return (
   <nav className="border-b border-gray-200 bg-white text-black">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-semibold">
          Job Portal
        </Link>

        <div className="flex items-center gap-6">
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
        </div>
      </div>
    </nav>
  );
};

export default Navbar;