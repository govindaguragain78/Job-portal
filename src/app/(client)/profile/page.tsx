"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";

import { getProfile } from "@/api/auth.api";
import ProfileForm from "@/components/jobseeker/form/ProfileForm";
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
      <h1 className="text-3xl font-bold">
        My Profile
      </h1>

      <p className="mt-2 text-gray-400">
        View and manage your profile information.
      </p>

      <div className="mt-6 rounded-lg border border-gray-700 bg-black p-5 text-white sm:p-6">
        {user.profileImage?.path && (
          <Image
            src={user.profileImage.path}
            alt="Profile"
            width={96}
            height={96}
            className="mb-6 h-24 w-24 rounded-full object-cover"
          />
        )}

        <div className="space-y-4 break-words">
          <div>
            <p className="text-sm text-gray-400">
              Name
            </p>
            <p className="mt-1 font-medium">
              {user.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              Email
            </p>
            <p className="mt-1">
              {user.email}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              Phone
            </p>
            <p className="mt-1">
              {user.phone || "Not added"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              Location
            </p>
            <p className="mt-1">
              {user.location || "Not added"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              Skills
            </p>
            <p className="mt-1">
              {user.skills?.length
                ? user.skills.join(", ")
                : "Not added"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              Bio
            </p>
            <p className="mt-1">
              {user.bio || "Not added"}
            </p>
          </div>

          {user.resume && (
            <a
              href={user.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-md bg-white px-4 py-2 font-medium text-black transition-all duration-200 hover:opacity-90"
            >
              View Resume
            </a>
          )}
        </div>
      </div>

      <ProfileForm user={user} />
    </section>
  );
};

const PrivateProfile = withAuth(
  ProfilePage,
  [UserRole.JOB_SEEKER]
);

export default PrivateProfile;