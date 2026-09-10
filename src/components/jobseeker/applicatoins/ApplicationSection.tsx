import React from "react";

import ApplicationList from "./ApplicationList";

const ApplicationSection = () => {
  return (
    <section className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="text-3xl font-bold">
        My Applications
      </h1>

      <p className="mt-2 text-gray-400">
        View and manage your job applications.
      </p>

      <ApplicationList />
    </section>
  );
};

export default ApplicationSection;