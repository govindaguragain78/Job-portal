"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";

import {
  getMyApplications,
  withdrawApplication,
} from "@/api/application.api";
import { IApplication } from "@/types/application.types";
import ApplicationCard from "./ApplicationCard";

const ApplicationList = () => {
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["my-applications"],
    queryFn: getMyApplications,
  });

  //* withdraw application
  const {
    mutate: withdraw,
    isPending: isWithdrawing,
  } = useMutation({
    mutationFn: withdrawApplication,

    onSuccess: (response) => {
      toast.success(
        response?.message ??
          "Application withdrawn successfully"
      );

      queryClient.invalidateQueries({
        queryKey: ["my-applications"],
      });
    },

    onError: (error: Error) => {
      toast.error(
        error?.message ??
          "Failed to withdraw application"
      );
    },
  });

  const applications: IApplication[] =
    data?.data?.applications ||
    data?.data ||
    [];

  if (isLoading) {
    return (
      <p className="mt-6 text-gray-400">
        Loading applications...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="mt-6">
        Failed to load applications.
      </p>
    );
  }

  if (applications.length === 0) {
    return (
      <p className="mt-6 text-gray-400">
        No applications found.
      </p>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      {applications.map((application) => (
        <ApplicationCard
          key={application._id}
          application={application}
          onWithdraw={withdraw}
          isWithdrawing={isWithdrawing}
        />
      ))}
    </div>
  );
};

export default ApplicationList;