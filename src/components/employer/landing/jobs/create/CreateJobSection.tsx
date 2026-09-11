import CreateJobForm from "./CreateJobForm";

const CreateJobSection = () => {
  return (
    <section>
      <h1 className="text-3xl font-bold">
        Post Job
      </h1>

      <p className="mt-2 text-gray-400">
        Create a new job for your company.
      </p>

      <CreateJobForm />
    </section>
  );
};

export default CreateJobSection;