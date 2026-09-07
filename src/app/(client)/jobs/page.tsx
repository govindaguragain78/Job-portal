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

      <div className="mt-7 grid gap-4 md:grid-cols-3">
        <input
          type="text"
          placeholder="Search jobs"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="rounded-md border border-gray-300 bg-white p-3 text-black outline-none placeholder:text-gray-500 focus:border-black"
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
          className="rounded-md border border-gray-300 bg-white p-3 text-black outline-none placeholder:text-gray-500 focus:border-black"
        />

        <select
          value={jobType}
          onChange={(e) =>
            setJobType(e.target.value)
          }
          className="rounded-md border border-gray-300 bg-white p-3 text-black outline-none focus:border-black"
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

      <div className="mt-8 space-y-5">
        {isLoading ? (
          <p className="text-white">
            Loading jobs...
          </p>
        ) : isError ? (
          <p className="text-white">
            Failed to load jobs.
          </p>
        ) : jobs.length === 0 ? (
          <p className="text-white">
            No jobs found.
          </p>
        ) : (
          jobs.map((job) => (
            <div
              key={job._id}
              className="rounded-lg border border-gray-700 bg-black p-5 text-white transition-all duration-200 hover:shadow-md"
            >
              <h2 className="text-xl font-semibold text-white">
                {job.title}
              </h2>

              <p className="mt-2 font-medium text-white">
                {job.company?.name}
              </p>

              <div className="mt-2 space-y-1 text-gray-300">
                <p>{job.location}</p>

                <p>{job.jobType}</p>

                {job.salary && (
                  <p>
                    Salary: {job.salary}
                  </p>
                )}
              </div>

              <Link
                href={`/jobs/${job._id}`}
                className="mt-5 inline-block rounded-md bg-white px-5 py-2 text-black transition-all duration-200 hover:scale-105 hover:opacity-90"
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