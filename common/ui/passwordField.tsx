"use client";

import { DetailedHTMLProps, InputHTMLAttributes, useState } from "react";
import { Noop, RefCallBack } from "react-hook-form";

import { ICONS } from "@/constants/icons";

interface PasswordFieldProps
  extends DetailedHTMLProps<
    InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  name: string;
  value: string;
  disabled?: boolean;
  placeholder?: string;
  onBlur: Noop;
  onChange: (...event: any[]) => void;
  ref: RefCallBack;
}

export const PasswordField = (props: PasswordFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="relative">
      <input
        className="w-full rounded-sm pl-10 py-2 px-3 text-base font-medium bg-transparent border border-gray-400/70 placeholder:text-gray-500 text-gray-600 focus:outline-primary-dark"
        type={showPassword ? "text" : "password"}
        {...props}
      />
      {showPassword ? (
        <ICONS.EyeOff
          onClick={() => setShowPassword(false)}
          className="size-5 absolute left-6 top-1/2 -translate-1/2 text-gray-700 hover:text-gray-600 transition-colors duration-300 cursor-pointer"
        />
      ) : (
        <ICONS.Eye
          onClick={() => setShowPassword(true)}
          className="size-5 absolute left-6 top-1/2 -translate-1/2 text-gray-700 hover:text-gray-600 transition-colors duration-300 cursor-pointer"
        />
      )}
    </div>
  );
};
