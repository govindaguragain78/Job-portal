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
import ProtectedRoute from "@/components/common/ProtectedRoute";
import { useAuth } from "@/contexts/auth.context";
import { UserRole } from "@/types/auth.types";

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
        toast.error("Failed to withdraw application");
      }
    },
  });

  const applications: IApplication[] =
    data?.data?.applications ||
    data?.data ||
    [];

  return (
    <ProtectedRoute roles={[UserRole.JOB_SEEKER]}>
      <section className="mx-auto max-w-6xl px-6 py-8">
        <h1 className="text-3xl font-bold">
          My Applications
        </h1>

        {isLoading ? (
          <p className="mt-6">
            Loading applications...
          </p>
        ) : isError ? (
          <p className="mt-6">
            Failed to load applications.
          </p>
        ) : (
          <div className="mt-6 space-y-4">
            {applications.length === 0 ? (
              <p>No applications found.</p>
            ) : (
              applications.map((application) => (
                <div
                  key={application._id}
                  className="border border-gray-200 bg-white p-5 text-black"
                >
                  <h2 className="text-xl font-semibold">
                    {application.job?.title}
                  </h2>

                  <p className="mt-2">
                    Status: {application.status}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      withdraw(application._id)
                    }
                    disabled={isWithdrawing}
                    className="mt-4 border border-red-500 px-4 py-2 text-red-600 disabled:opacity-50"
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
    </ProtectedRoute>
  );
};

export default ApplicationsPage;