import Link from "next/link";

const HomePage = () => {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-6xl items-center px-6">
      <div>
        <h1 className="text-4xl font-bold">
          Find Your Next Opportunity
        </h1>

        <p className="mt-4 max-w-xl text-gray-600">
          Search jobs, apply easily, and manage your career in one place.
        </p>

        <div className="mt-6 flex gap-4">
          <Link
            href="/jobs"
            className="bg-black px-5 py-2 text-white"
          >
            Browse Jobs
          </Link>

          <Link
            href="/register"
            className="border px-5 py-2"
          >
            Create Account
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomePage;