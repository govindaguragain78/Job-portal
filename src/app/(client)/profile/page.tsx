"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { getProfile } from "@/api/auth.api";
import ProfileInfo from "@/components/jobseeker/profile/ProfileInfo";
import { UserRole } from "@/types/auth.types";
import withAuth from "@/hoc/withAuth.hoc";

const ProfilePage = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
    retry: false,
  });

  const user = data?.data;

  if (isLoading) {
    return (
      <p className="p-6 text-gray-400">
        Loading profile...
      </p>
    );
  }

  if (isError || !user) {
    return (
      <p className="p-6">
        Failed to load profile.
      </p>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            My Profile
          </h1>

          <p className="mt-2 text-gray-400">
            View your profile information.
          </p>
        </div>

        <Link
          href="/profile/edit"
          className="rounded-md bg-white px-4 py-2 font-medium text-black transition-all duration-200 hover:opacity-90"
        >
          Edit Profile
        </Link>
      </div>

      <ProfileInfo user={user} />
    </section>
  );
};

const PrivateProfile = withAuth(
  ProfilePage,
  [UserRole.JOB_SEEKER]
);

export default PrivateProfile;