import Link from "next/link";

const EmployerDashboard = () => {
  return (
    <section>
      <h1 className="text-3xl font-bold">
        Employer Dashboard
      </h1>

      <p className="mt-2 text-gray-600">
        Manage your company, jobs and applicants.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Link
          href="/employer/company"
          className="border border-gray-200 bg-white p-5 text-black"
        >
          <h2 className="text-xl font-semibold">
            Company
          </h2>

          <p className="mt-2 text-gray-600">
            Manage company information.
          </p>
        </Link>

        <Link
          href="/employer/jobs"
          className="border border-gray-200 bg-white p-5 text-black"
        >
          <h2 className="text-xl font-semibold">
            My Jobs
          </h2>

          <p className="mt-2 text-gray-600">
            View and manage your jobs.
          </p>
        </Link>

        <Link
          href="/employer/jobs/create"
          className="border border-gray-200 bg-white p-5 text-black"
        >
          <h2 className="text-xl font-semibold">
            Post Job
          </h2>

          <p className="mt-2 text-gray-600">
            Create a new job.
          </p>
        </Link>
      </div>
    </section>
  );
};

export default EmployerDashboard;