import React from "react";

interface IProps {
  label: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const Button = ({
  label,
  type = "button",
  disabled = false,
}: IProps) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className="w-full cursor-pointer rounded-md bg-white py-3 font-medium text-black transition-all duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {label}
    </button>
  );
};

export default Button;