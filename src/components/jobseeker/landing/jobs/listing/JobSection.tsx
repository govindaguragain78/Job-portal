"use client";

import { useState } from "react";

import JobFilter from "./JobFilter";
import JobList from "./JobList";

const JobSection = () => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div>
        <p className="text-sm font-medium text-gray-400">
          FIND OPPORTUNITIES
        </p>

        <h1 className="mt-2 text-3xl font-bold text-white">
          Jobs
        </h1>

        <p className="mt-2 text-gray-300">
          Search and find a job that matches your skills.
        </p>
      </div>

      <JobFilter
        search={search}
        location={location}
        jobType={jobType}
        setSearch={setSearch}
        setLocation={setLocation}
        setJobType={setJobType}
      />

      <JobList
        search={search}
        location={location}
        jobType={jobType}
      />
    </section>
  );
};

export default JobSection;