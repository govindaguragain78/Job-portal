import RegisterForm from "@/components/auth/RegisterForm";

const RegisterPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md p-6">
        <h1 className="mb-6 text-2xl font-bold">
          Create Account
        </h1>

        <RegisterForm />
      </div>
    </div>
  );
};

export default RegisterPage;