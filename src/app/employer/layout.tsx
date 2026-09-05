import { ReactNode } from "react";
import Navbar from "@/components/common/Navbar";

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

export default EmployerLayout;