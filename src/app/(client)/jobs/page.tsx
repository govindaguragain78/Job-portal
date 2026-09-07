"use client";

import Link from "next/link";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { getAllJobs } from "@/api/jobs.api";
import { IJob } from "@/types/job.types";

const JobsPage = () => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["jobs", search, location, jobType],
    queryFn: () =>
      getAllJobs({
        search,
        location,
        jobType,
      }),
  });

  const jobs: IJob[] = data?.data?.jobs || [];

  return (
    <section className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="text-3xl font-bold">
        Jobs
      </h1>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <input
          type="text"
          placeholder="Search jobs"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border border-gray-300 p-2"
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
          className="border border-gray-300 p-2"
        />

        <select
          value={jobType}
          onChange={(e) =>
            setJobType(e.target.value)
          }
          className="border border-gray-300 p-2"
        >
          <option value="">
            All Job Types
          </option>

          <option value="Full Time">
            Full Time
          </option>

          <option value="Part Time">
            Part Time
          </option>

          <option value="Internship">
            Internship
          </option>

          <option value="Contract">
            Contract
          </option>
        </select>
      </div>

      <div className="mt-8 space-y-4">
        {isLoading ? (
          <p>Loading jobs...</p>
        ) : isError ? (
          <p>Failed to load jobs.</p>
        ) : jobs.length === 0 ? (
          <p>No jobs found.</p>
        ) : (
          jobs.map((job) => (
            <div
              key={job._id}
              className="border border-gray-200 bg-white p-5 text-black"
            >
              <h2 className="text-xl font-semibold">
                {job.title}
              </h2>

              <p className="mt-2">
                {job.company?.name}
              </p>

              <p>{job.location}</p>

              <p>{job.jobType}</p>

              {job.salary && (
                <p>
                  Salary: {job.salary}
                </p>
              )}

              <Link
                href={`/jobs/${job._id}`}
                className="mt-4 inline-block bg-black px-4 py-2 text-white"
              >
                View Details
              </Link>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default JobsPage;