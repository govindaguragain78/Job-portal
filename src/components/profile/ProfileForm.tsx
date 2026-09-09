"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

import { updateProfile } from "@/api/auth.api";
import { IUser } from "@/types/auth.types";
import Input from "@/components/common/form/Input";

interface ProfileFormProps {
  user: IUser;
}

interface IProfileFormData {
  phone?: string;
  location?: string;
  skills?: string;
  bio?: string;
  profileImage?: FileList;
  resume?: FileList;
}

const ProfileForm = ({
  user,
}: ProfileFormProps) => {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IProfileFormData>();

  useEffect(() => {
    reset({
      phone: user.phone || "",
      location: user.location || "",
      skills:
        user.skills?.join(", ") || "",
      bio: user.bio || "",
    });
  }, [user, reset]);

  const { mutate, isPending } = useMutation({
    mutationFn: updateProfile,

    onSuccess: () => {
      toast.success(
        "Profile updated successfully"
      );

      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });
    },

    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Failed to update profile"
        );
      } else {
        toast.error(
          "Failed to update profile"
        );
      }
    },
  });

  const onSubmit = (
    data: IProfileFormData
  ) => {
    const formData = new FormData();

    if (data.phone) {
      formData.append(
        "phone",
        data.phone
      );
    }

    if (data.location) {
      formData.append(
        "location",
        data.location
      );
    }

    if (data.skills) {
      formData.append(
        "skills",
        data.skills
      );
    }

    if (data.bio) {
      formData.append(
        "bio",
        data.bio
      );
    }

    if (data.profileImage?.[0]) {
      formData.append(
        "profileImage",
        data.profileImage[0]
      );
    }

    if (data.resume?.[0]) {
      formData.append(
        "resume",
        data.resume[0]
      );
    }

    mutate(formData);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-8 space-y-4 rounded-lg border border-gray-700 bg-black p-5 text-white sm:p-6"
    >
      <h2 className="text-2xl font-semibold">
        Update Profile
      </h2>

      <Input
        label="Phone"
        {...register("phone")}
        error={errors.phone?.message}
      />

      <Input
        label="Location"
        {...register("location")}
        error={errors.location?.message}
      />

      <Input
        label="Skills"
        placeholder="React, Node.js, MongoDB"
        {...register("skills")}
        error={errors.skills?.message}
      />

      <div>
        <label className="mb-2 block text-sm font-medium text-white">
          Bio
        </label>

        <textarea
          {...register("bio")}
          className="min-h-28 w-full rounded-md border border-gray-300 bg-white p-3 text-black outline-none focus:border-gray-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-white">
          Profile Image
        </label>

        <input
          type="file"
          accept=".png,.jpg,.jpeg,.webp"
          {...register("profileImage")}
          className="block w-full rounded-md border border-gray-600 p-2 text-sm text-white"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-white">
          Resume
        </label>

        <input
          type="file"
          accept=".pdf"
          {...register("resume")}
          className="block w-full rounded-md border border-gray-600 p-2 text-sm text-white"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-white px-5 py-2 font-bold text-black transition-all duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending
          ? "Updating..."
          : "Update Profile"}
      </button>
    </form>
  );
};

export default ProfileForm;