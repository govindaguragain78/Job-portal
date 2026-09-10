"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updateProfile } from "@/api/auth.api";
import { IUser } from "@/types/auth.types";
import Input from "@/components/common/ui/Input";
import FileInput from "@/components/common/ui/FileInput";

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

    onError: (error: Error) => {
      toast.error(
        error?.message ??
          "Failed to update profile"
      );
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
        register={register}
        id="phone"
        label="Phone"
        name="phone"
        placeholder="Enter your phone number"
        error={errors?.phone?.message}
      />

      <Input
        register={register}
        id="location"
        label="Location"
        name="location"
        placeholder="Enter your location"
        error={errors?.location?.message}
      />

      <Input
        register={register}
        id="skills"
        label="Skills"
        name="skills"
        placeholder="React, Node.js, MongoDB"
        error={errors?.skills?.message}
      />

      <Input
        register={register}
        id="bio"
        label="Bio"
        name="bio"
        placeholder="Write something about yourself"
        error={errors?.bio?.message}
        multiline
      />

      <FileInput
        register={register}
        id="profileImage"
        label="Profile Image"
        name="profileImage"
        accept=".png,.jpg,.jpeg,.webp"
      />

      <FileInput
        register={register}
        id="resume"
        label="Resume"
        name="resume"
        accept=".pdf"
      />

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