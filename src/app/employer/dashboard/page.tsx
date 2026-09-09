import Link from "next/link";

const EmployerDashboard = () => {
  return (
    <section>
      <h1 className="text-3xl font-bold">
        Employer Dashboard
      </h1>

      <p className="mt-2 text-gray-400">
        Manage your company, jobs and applicants.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Link
          href="/employer/company"
          className="rounded-lg border border-gray-700 bg-black p-5 text-white transition-all duration-200 hover:scale-105 hover:opacity-90"
        >
          <h2 className="text-xl font-semibold">
            Company
          </h2>

          <p className="mt-2 text-gray-400">
            Manage company information.
          </p>
        </Link>

        <Link
          href="/employer/jobs"
          className="rounded-lg border border-gray-700 bg-black p-5 text-white transition-all duration-200 hover:scale-105 hover:opacity-90"
        >
          <h2 className="text-xl font-semibold">
            My Jobs
          </h2>

          <p className="mt-2 text-gray-400">
            View and manage your jobs.
          </p>
        </Link>

        <Link
          href="/employer/jobs/create"
          className="rounded-lg border border-gray-700 bg-black p-5 text-white transition-all duration-200 hover:scale-105 hover:opacity-90"
        >
          <h2 className="text-xl font-semibold">
            Post Job
          </h2>

          <p className="mt-2 text-gray-400">
            Create a new job.
          </p>
        </Link>
      </div>
    </section>
  );
};

export default EmployerDashboard;
