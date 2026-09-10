import React from "react";
import {
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import { LuAsterisk } from "react-icons/lu";

interface IProps<T extends FieldValues> {
  required?: boolean;
  label: string;
  id: string;
  name: Path<T>;
  register: UseFormRegister<T>;
  accept?: string;
}

function FileInput<T extends FieldValues>({
  name,
  label,
  required = false,
  id,
  register,
  accept,
}: IProps<T>) {
  return (
    <div className="flex flex-col gap-1 mb-2">
      <div className="flex">
        <label
          className="text-sm font-medium text-white"
          htmlFor={id}
        >
          {label}
        </label>

        {required && (
          <LuAsterisk
            size={10}
            className="text-red-500"
          />
        )}
      </div>

      <input
        {...register(name)}
        id={id}
        type="file"
        accept={accept}
        className="block w-full rounded-md border border-gray-600 p-2 text-sm text-white"
      />
    </div>
  );
}

export default FileInput;