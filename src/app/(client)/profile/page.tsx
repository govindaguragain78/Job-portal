"use client";

import ProfileSection from "@/components/jobseeker/profile/ProfileSection";
import { UserRole } from "@/types/auth.types";
import withAuth from "@/hoc/withAuth.hoc";

const ProfilePage = () => {
  return <ProfileSection />;
};

const PrivateProfile = withAuth(
  ProfilePage,
  [UserRole.JOB_SEEKER]
);

export default PrivateProfile;