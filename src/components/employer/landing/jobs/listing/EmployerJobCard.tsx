import Link from "next/link";

import { IJob } from "@/types/job.types";

interface IProps {
  job: IJob;
  onDelete: (jobId: string) => void;
  isDeleting: boolean;
}

const EmployerJobCard = ({
  job,
  onDelete,
  isDeleting,
}: IProps) => {
  return (
    <div className="rounded-lg border border-gray-700 bg-black p-5 text-white">
      <h2 className="text-xl font-semibold">
        {job.title}
      </h2>

      <p className="mt-2 text-gray-400">
        {job.location}
      </p>

      <p className="mt-1 text-gray-400">
        {job.jobType}
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        <Link
          href={`/employer/jobs/${job._id}/edit`}
          className="rounded-md border border-gray-500 px-4 py-2 transition-all duration-200 hover:bg-gray-900"
        >
          Edit
        </Link>

        <button
          type="button"
          onClick={() => onDelete(job._id)}
          disabled={isDeleting}
          className="rounded-md border border-gray-500 px-4 py-2 transition-all duration-200 hover:border-red-500 hover:text-red-500 disabled:opacity-50"
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </button>

        <Link
          href={`/employer/jobs/${job._id}/applications`}
          className="rounded-md bg-white px-4 py-2 font-medium text-black transition-all duration-200 hover:opacity-90"
        >
          Applicants
        </Link>
      </div>
    </div>
  );
};

export default EmployerJobCard;