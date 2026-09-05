"use client";

import { useQuery } from "@tanstack/react-query";

import { getMyApplications } from "@/api/application.api";
import { IApplication } from "@/types/application.types";

const MyApplicationsPage = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["my-applications"],
    queryFn: getMyApplications,
  });

  const applications: IApplication[] =
    data?.data?.applications ||
    data?.data ||
    [];

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10">
        Loading applications...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10">
        Failed to load applications.
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">
        My Applications
      </h1>

      <div className="mt-6 space-y-4">
        {applications.length === 0 ? (
          <p>No applications yet.</p>
        ) : (
          applications.map((application) => (
            <div
              key={application._id}
              className="border border-gray-200 bg-white p-5 text-black"
            >
              <h2 className="text-xl font-semibold">
                {application.job?.title}
              </h2>

              <p className="mt-2">
                Status: {application.status}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default MyApplicationsPage;