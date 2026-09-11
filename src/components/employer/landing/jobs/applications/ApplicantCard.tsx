import React from "react";

import {
  ApplicationStatus,
  IApplication,
} from "@/types/application.types";

interface IProps {
  application: IApplication;
  onStatusChange: (
    applicationId: string,
    status: ApplicationStatus
  ) => void;
  isPending: boolean;
}

const ApplicantCard = ({
  application,
  onStatusChange,
  isPending,
}: IProps) => {
  return (
    <div className="rounded-lg border border-gray-700 bg-black p-5 text-white">
      <h2 className="text-xl font-semibold">
        {application.applicant?.name}
      </h2>

      <p className="mt-2 text-gray-400">
        {application.applicant?.email}
      </p>

      <p className="mt-3 text-sm text-gray-400">
        Status:{" "}
        <span className="font-medium text-white">
          {application.status}
        </span>
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          disabled={isPending}
          onClick={() =>
            onStatusChange(
              application._id,
              "SHORTLISTED"
            )
          }
          className="rounded-md bg-white px-4 py-2 font-medium text-black transition-all duration-200 hover:opacity-90 disabled:opacity-50"
        >
          Shortlist
        </button>

        <button
          type="button"
          disabled={isPending}
          onClick={() =>
            onStatusChange(
              application._id,
              "REJECTED"
            )
          }
          className="rounded-md border border-gray-500 px-4 py-2 transition-all duration-200 hover:border-red-500 hover:text-red-500 disabled:opacity-50"
        >
          Reject
        </button>
      </div>
    </div>
  );
};

export default ApplicantCard;