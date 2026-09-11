import React from "react";
import {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";
import { LuAsterisk } from "react-icons/lu";

interface IProps<T extends FieldValues> {
  name: Path<T>;
  type?: "text" | "password" | "email" | "number";
  label: string;
  placeholder?: string;
  id: string;
  register: UseFormRegister<T>;
  registerOptions?: RegisterOptions<T>;
  error?: string;
  required?: boolean;
  multiline?: boolean;
}

function Input<T extends FieldValues>({
  multiline = false,
  required = false,
  name,
  id,
  label,
  placeholder = "Start typing...",
  type = "text",
  register,
  registerOptions,
  error,
}: IProps<T>) {
  return (
    <div className="flex flex-col gap-2">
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

      {multiline ? (
        <textarea
          {...register(name, registerOptions)}
          id={id}
          placeholder={placeholder}
          className={`min-h-40 w-full rounded-md border bg-white px-3 py-3 text-black outline-none placeholder:text-gray-500 ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-gray-300 focus:border-gray-500"
          }`}
        />
      ) : (
        <input
          {...register(name, registerOptions)}
          id={id}
          placeholder={placeholder}
          type={type}
          className={`w-full rounded-md border bg-white px-3 py-3 text-black outline-none placeholder:text-gray-500 ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-gray-300 focus:border-gray-500"
          }`}
        />
      )}

      <small className="h-3 -mt-0.5 text-red-500">
        {error}
      </small>
    </div>
  );
}

export default Input;