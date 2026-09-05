import { ReactNode } from "react";
import Navbar from "@/components/common/Navbar";

const ClientLayout = ({
  children,
}: {
  children: ReactNode;
}) => {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        {children}
      </main>
    </>
  );
};

export default ClientLayout;