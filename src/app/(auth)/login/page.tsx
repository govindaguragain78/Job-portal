import Link from "next/link";
import LoginForm from "@/components/common/form/LoginForm";

const LoginPage = () => {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <section className="w-full max-w-md rounded-lg border border-gray-700 bg-black p-6 sm:p-8">
        <Link
          href="/"
          className="mb-5 inline-block text-sm text-gray-400 transition-all duration-200 hover:text-white"
        >
          ← Back to Home
        </Link>

        <div className="mb-6">
          <p className="text-sm font-medium text-gray-400">
            WELCOME BACK
          </p>

          <h1 className="mt-2 text-3xl font-bold text-white">
            Login
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Login to continue to your account.
          </p>
        </div>

        <LoginForm />
      </section>
    </main>
  );
};

export default LoginPage;