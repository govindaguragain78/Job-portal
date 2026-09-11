import Link from "next/link";

import ApplicantList from "./ApplicantList";

const ApplicantSection = () => {
  return (
    <section>
      <Link
        href="/employer/jobs"
        className="mb-4 inline-block text-sm text-gray-400 transition-all duration-200 hover:text-white"
      >
        ← Back
      </Link>

      <h1 className="text-3xl font-bold">
        Applicants
      </h1>

      <p className="mt-2 text-gray-400">
        View and manage job applicants.
      </p>

      <ApplicantList />
    </section>
  );
};

export default ApplicantSection;