"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import axios from "axios";

import {
  getMyApplications,
  withdrawApplication,
} from "@/api/application.api";
import { IApplication } from "@/types/application.types";
import { useAuth } from "@/contexts/auth.context";
import { UserRole } from "@/types/auth.types";
import withAuth from "@/hoc/withAuth.hoc";

const ApplicationsPage = () => {
  const { user, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["my-applications"],
    queryFn: getMyApplications,
    enabled:
      !authLoading &&
      user?.role === UserRole.JOB_SEEKER,
  });

  const {
    mutate: withdraw,
    isPending: isWithdrawing,
  } = useMutation({
    mutationFn: withdrawApplication,

    onSuccess: (response) => {
      toast.success(
        response.message ||
          "Application withdrawn successfully"
      );

      queryClient.invalidateQueries({
        queryKey: ["my-applications"],
      });
    },

    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Failed to withdraw application"
        );
      } else {
        toast.error(
          "Failed to withdraw application"
        );
      }
    },
  });

  const applications: IApplication[] =
    data?.data?.applications ||
    data?.data ||
    [];

  return (
    <section className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="text-3xl font-bold">
        My Applications
      </h1>

      <p className="mt-2 text-gray-400">
        View and manage your job applications.
      </p>

      {isLoading ? (
        <p className="mt-6 text-gray-400">
          Loading applications...
        </p>
      ) : isError ? (
        <p className="mt-6">
          Failed to load applications.
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {applications.length === 0 ? (
            <p className="text-gray-400">
              No applications found.
            </p>
          ) : (
            applications.map((application) => (
              <div
                key={application._id}
                className="rounded-lg border border-gray-700 bg-black p-5 text-white"
              >
                <h2 className="text-xl font-semibold">
                  {application.job?.title}
                </h2>

                <p className="mt-3 text-sm text-gray-400">
                  Status:{" "}
                  <span className="font-medium text-white">
                    {application.status}
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() =>
                    withdraw(application._id)
                  }
                  disabled={isWithdrawing}
                  className="mt-4 rounded-md bg-white px-4 py-2 font-medium text-black transition-all duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isWithdrawing
                    ? "Withdrawing..."
                    : "Withdraw Application"}
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
};

const PrivateApplications = withAuth(
  ApplicationsPage,
  [UserRole.JOB_SEEKER]
);

export default PrivateApplications;