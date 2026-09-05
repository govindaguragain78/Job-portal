import { ReactNode } from "react";
import Navbar from "@/components/common/Navbar";
import { UserRole } from "@/types/auth.types";
import ProtectedRoute from "@/components/common/ProtectedRoute";

const EmployerLayout = ({
  children,
}: {
  children: ReactNode;
}) => {
  return (
    <>
      <Navbar />

      <ProtectedRoute roles={[UserRole.EMPLOYER]}>
        <main className="mx-auto w-full max-w-6xl px-6 py-8">
          {children}
        </main>
      </ProtectedRoute>
    </>
  );
};

export default EmployerLayout;