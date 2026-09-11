"use client";

import { useQuery } from "@tanstack/react-query";

import { getCompany } from "@/api/company.api";
import CompanyForm from "./CompanyForm";

const CompanySection = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["company"],
    queryFn: getCompany,
    retry: false,
  });

  const company = data?.data;

  if (isLoading) {
    return <p>Loading company...</p>;
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">
        Company
      </h1>

      <p className="mt-2 text-gray-400">
        {company
          ? "Update your company information."
          : "Create your company before posting jobs."}
      </p>

      <CompanyForm company={company} />
    </section>
  );
};

export default CompanySection;