import Link from "next/link";

import EditJobForm from "./EditJobForm";

const EditJobSection = () => {
  return (
    <section>
      <Link
        href="/employer/jobs"
        className="mb-4 inline-block text-sm text-gray-400 transition-all duration-200 hover:text-white"
      >
        ← Back
      </Link>

      <h1 className="text-3xl font-bold">
        Edit Job
      </h1>

      <p className="mt-2 text-gray-400">
        Update your job information.
      </p>

      <EditJobForm />
    </section>
  );
};

export default EditJobSection;