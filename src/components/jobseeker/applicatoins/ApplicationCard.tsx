import React from "react";

import { IApplication } from "@/types/application.types";

interface IProps {
  application: IApplication;
  onWithdraw: (id: string) => void;
  isWithdrawing: boolean;
}

const ApplicationCard = ({
  application,
  onWithdraw,
  isWithdrawing,
}: IProps) => {
  return (
    <div className="rounded-lg border border-gray-700 bg-black p-5 text-white">
      <h2 className="text-xl font-semibold">
        {application.job?.title}
      </h2>

      <p className="mt-3 text-sm text-gray-400">
        Status:{" "}
        <span className="font-medium text-white">
          {application.status}
        </span>
      </p>

      <button
        type="button"
        onClick={() =>
          onWithdraw(application._id)
        }
        disabled={isWithdrawing}
        className="mt-4 rounded-md bg-white px-4 py-2 font-medium text-black transition-all duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isWithdrawing
          ? "Withdrawing..."
          : "Withdraw Application"}
      </button>
    </div>
  );
};

export default ApplicationCard;