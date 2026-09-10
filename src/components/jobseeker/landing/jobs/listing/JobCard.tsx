import Link from "next/link";
import React from "react";

import { IJob } from "@/types/job.types";

interface IProps {
  job: IJob;
}

const JobCard = ({ job }: IProps) => {
  return (
    <div className="rounded-lg border border-gray-700 bg-black p-5 text-white transition-all duration-200 hover:shadow-md">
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
          <p>Salary: {job.salary}</p>
        )}
      </div>

      <Link
        href={`/jobs/${job._id}`}
        className="mt-5 inline-block rounded-md bg-white px-5 py-2 text-black transition-all duration-200 hover:scale-105 hover:opacity-90"
      >
        View Details
      </Link>
    </div>
  );
};

export default JobCard;