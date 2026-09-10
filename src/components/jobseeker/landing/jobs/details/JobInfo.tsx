import React from "react";

import { IJob } from "@/types/job.types";

interface IProps {
  job: IJob;
}

const JobInfo = ({ job }: IProps) => {
  return (
    <>
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-gray-400">
          {job.company?.name}
        </p>

        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          {job.title}
        </h1>

        <p className="mt-3 max-w-2xl text-gray-400">
          View the job information below and apply if this opportunity matches your skills.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-gray-700 bg-black p-4">
          <p className="text-sm text-gray-400">
            Location
          </p>

          <p className="mt-2 font-medium text-white">
            {job.location}
          </p>
        </div>

        <div className="rounded-lg border border-gray-700 bg-black p-4">
          <p className="text-sm text-gray-400">
            Job Type
          </p>

          <p className="mt-2 font-medium text-white">
            {job.jobType}
          </p>
        </div>

        <div className="rounded-lg border border-gray-700 bg-black p-4">
          <p className="text-sm text-gray-400">
            Salary
          </p>

          <p className="mt-2 font-medium text-white">
            {job.salary
              ? job.salary
              : "Not specified"}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-gray-700 bg-black p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-white">
          Job Description
        </h2>

        <div className="mt-4 h-px bg-gray-700" />

        <p className="mt-5 whitespace-pre-line leading-7 text-gray-300">
          {job.description}
        </p>
      </div>
    </>
  );
};

export default JobInfo;