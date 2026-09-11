"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { getProfile } from "@/api/auth.api";
import ProfileForm from "@/components/jobseeker/profile/ProfileForm";
import { UserRole } from "@/types/auth.types";
import withAuth from "@/hoc/withAuth.hoc";

const EditProfilePage = () => {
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
      <Link
        href="/profile"
        className="mb-4 inline-block text-sm text-gray-400 transition-all duration-200 hover:text-white"
      >
        ← Back
      </Link>

      <h1 className="text-3xl font-bold">
        Edit Profile
      </h1>

      <p className="mt-2 text-gray-400">
        Update your profile information.
      </p>

      <ProfileForm user={user} />
    </section>
  );
};

const PrivateEditProfile = withAuth(
  EditProfilePage,
  [UserRole.JOB_SEEKER]
);

export default PrivateEditProfile;