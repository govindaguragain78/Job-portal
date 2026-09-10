import React from "react";

interface IProps {
  alreadyApplied: boolean;
  isPending: boolean;
  onApply: () => void;
}

const ApplyJobButton = ({
  alreadyApplied,
  isPending,
  onApply,
}: IProps) => {
  return (
    <div className="mt-8 border-t border-gray-700 pt-6">
      <button
        type="button"
        onClick={onApply}
        disabled={
          isPending ||
          alreadyApplied
        }
        className="rounded-md bg-white px-7 py-3 font-medium text-black transition-all duration-200 hover:scale-105 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {alreadyApplied
          ? "Already Applied"
          : isPending
          ? "Applying..."
          : "Apply Now"}
      </button>
    </div>
  );
};

export default ApplyJobButton;