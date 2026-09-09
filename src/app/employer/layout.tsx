"use client";

import { ReactNode } from "react";

import Navbar from "@/components/common/Navbar";
// import withAuth from "@/hoc/withAuth.hoc";
import { UserRole } from "@/types/auth.types";
import withAuth from "@/hoc/withAuth.hoc";

const EmployerLayout = ({
  children,
}: {
  children: ReactNode;
}) => {
  return (
    <>
      <Navbar />

      <main className="mx-auto w-full max-w-6xl px-6 py-8">
        {children}
      </main>
    </>
  );
};

const PrivateLayout = withAuth(
  EmployerLayout,
  [UserRole.EMPLOYER]
);

export default PrivateLayout;