"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";

import { getProfile } from "@/api/auth.api";
import ProfileForm from "@/components/profile/ProfileForm";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import { UserRole } from "@/types/auth.types";

const ProfilePage = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
    retry: false,
  });

  const user = data?.data;

  if (isLoading) {
    return <p className="p-6">Loading profile...</p>;
  }

  if (isError || !user) {
    return <p className="p-6">Failed to load profile.</p>;
  }

  return (
    <ProtectedRoute roles={[UserRole.JOB_SEEKER]}>
      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-bold">
          My Profile
        </h1>

        <div className="mt-6 border border-gray-200 bg-white p-4 text-black sm:p-6">
          {user.profileImage?.path && (
            <Image
              src={user.profileImage.path}
              alt="Profile"
              width={96}
              height={96}
              className="mb-5 h-24 w-24 rounded-full object-cover"
            />
          )}

          <div className="space-y-3 break-words">
            <p>
              <strong>Name:</strong> {user.name}
            </p>

            <p>
              <strong>Email:</strong> {user.email}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {user.phone || "Not added"}
            </p>

            <p>
              <strong>Location:</strong>{" "}
              {user.location || "Not added"}
            </p>

            <p>
              <strong>Skills:</strong>{" "}
              {user.skills?.length
                ? user.skills.join(", ")
                : "Not added"}
            </p>

            <p>
              <strong>Bio:</strong>{" "}
              {user.bio || "Not added"}
            </p>

            {user.resume && (
              <a
                href={user.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border px-4 py-2"
              >
                View Resume
              </a>
            )}
          </div>
        </div>

        <ProfileForm user={user} />
      </section>
    </ProtectedRoute>
  );
};

export default ProfilePage;