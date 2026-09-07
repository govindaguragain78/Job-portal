"use client";

import Link from "next/link";

import { useAuth } from "@/contexts/auth.context";
import { UserRole } from "@/types/auth.types";

const HomePage = () => {
  const { user, isLoading } = useAuth();

  return (
    <section className="mx-auto flex min-h-[80vh] max-w-6xl items-center px-6 py-12">
      <div className="max-w-2xl">
        <p className="mb-3 text-sm font-medium text-gray-400">
          JOB PORTAL
        </p>

        <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
          Find Your Next Opportunity
        </h1>

        <p className="mt-5 max-w-xl text-lg leading-7 text-gray-300">
          Search for jobs, apply easily, and manage your career from one simple platform.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/jobs"
            className="rounded-md bg-white px-6 py-3 text-black transition-all duration-200 hover:scale-105 hover:opacity-90"
          >
            Browse Jobs
          </Link>

          {!isLoading && !user && (
            <Link
              href="/register"
              className="rounded-md border border-gray-600 bg-black px-6 py-3 text-white transition-all duration-200 hover:scale-105 hover:border-gray-400"
            >
              Create Account
            </Link>
          )}

          {!isLoading &&
            user?.role === UserRole.JOB_SEEKER && (
              <Link
                href="/profile"
                className="rounded-md border border-gray-600 bg-black px-6 py-3 text-white transition-all duration-200 hover:scale-105 hover:border-gray-400"
              >
                My Profile
              </Link>
            )}

          {!isLoading &&
            user?.role === UserRole.EMPLOYER && (
              <Link
                href="/employer/dashboard"
                className="rounded-md border border-gray-600 bg-black px-6 py-3 text-white transition-all duration-200 hover:scale-105 hover:border-gray-400"
              >
                Dashboard
              </Link>
            )}
        </div>
      </div>
    </section>
  );
};

export default HomePage;