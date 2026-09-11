import Link from "next/link";

import ForgotPasswordForm from "@/components/common/form/ForgotPasswordForm";

const ForgotPasswordPage = () => {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <section className="w-full max-w-md rounded-lg border border-gray-700 bg-black p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-400">
            PASSWORD RECOVERY
          </p>

          <h1 className="mt-2 text-3xl font-bold text-white">
            Forgot Password
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Enter your email and we&apos;ll send you a
            password reset link.
          </p>
        </div>

        <ForgotPasswordForm />

        <p className="mt-5 text-center text-sm text-gray-400">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-medium text-white hover:underline"
          >
            Login
          </Link>
        </p>
      </section>
    </main>
  );
};

export default ForgotPasswordPage;