import Image from "next/image";

import { IUser } from "@/types/auth.types";

interface IProps {
  user: IUser;
}

const ProfileInfo = ({ user }: IProps) => {
  return (
    <div className="mt-6 rounded-lg border border-gray-700 bg-black p-5 text-white sm:p-6">
      {user.profileImage?.path && (
        <Image
          src={user.profileImage.path}
          alt="Profile"
          width={96}
          height={96}
          className="mb-6 h-24 w-24 rounded-full object-cover"
        />
      )}

      <div className="space-y-4 break-words">
        <div>
          <p className="text-sm text-gray-400">
            Name
          </p>
          <p className="mt-1 font-medium">
            {user.name}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-400">
            Email
          </p>
          <p className="mt-1">
            {user.email}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-400">
            Phone
          </p>
          <p className="mt-1">
            {user.phone || "Not added"}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-400">
            Location
          </p>
          <p className="mt-1">
            {user.location || "Not added"}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-400">
            Skills
          </p>
          <p className="mt-1">
            {user.skills?.length
              ? user.skills.join(", ")
              : "Not added"}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-400">
            Bio
          </p>
          <p className="mt-1">
            {user.bio || "Not added"}
          </p>
        </div>

        {user.resume && (
          <a
            href={user.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-md bg-white px-4 py-2 font-medium text-black transition-all duration-200 hover:opacity-90"
          >
            View Resume
          </a>
        )}
      </div>
    </div>
  );
};

export default ProfileInfo;