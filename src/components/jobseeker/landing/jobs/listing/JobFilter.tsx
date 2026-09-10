import React from "react";

interface IProps {
  search: string;
  location: string;
  jobType: string;
  setSearch: (value: string) => void;
  setLocation: (value: string) => void;
  setJobType: (value: string) => void;
}

const JobFilter = ({
  search,
  location,
  jobType,
  setSearch,
  setLocation,
  setJobType,
}: IProps) => {
  return (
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
  );
};

export default JobFilter;