import Link from "next/link";

import EmployerJobList from "./EmployerJobList";

const EmployerJobSection = () => {
  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">
          My Jobs
        </h1>

        <Link
          href="/employer/jobs/create"
          className="rounded-md bg-white px-4 py-2 font-medium text-black transition-all duration-200 hover:opacity-90"
        >
          Post Job
        </Link>
      </div>

      <EmployerJobList />
    </section>
  );
};

export default EmployerJobSection;