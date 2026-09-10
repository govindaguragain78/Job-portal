"use client";

import ApplicationSection from "@/components/jobseeker/landing/applicatoins/ApplicationSection";
import withAuth from "@/hoc/withAuth.hoc";
import { UserRole } from "@/types/auth.types";

const ApplicationsPage = () => {
  return <ApplicationSection />;
};

const PrivateApplications = withAuth(
  ApplicationsPage,
  [UserRole.JOB_SEEKER]
);

export default PrivateApplications;