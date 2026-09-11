import ResetPasswordForm from "@/components/common/form/ResetPasswordForm";

const ResetPasswordPage = () => {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <section className="w-full max-w-md rounded-lg border border-gray-700 bg-black p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-400">
            PASSWORD RECOVERY
          </p>

          <h1 className="mt-2 text-3xl font-bold text-white">
            Reset Password
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Enter your new password below.
          </p>
        </div>

        <ResetPasswordForm />
      </section>
    </main>
  );
};

export default ResetPasswordPage;