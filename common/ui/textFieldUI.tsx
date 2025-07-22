"use client"

import { ChangeEvent, FC } from "react";
import {
  TextField,
  BaseTextFieldProps,
  FilledInputProps,
  OutlinedInputProps,
  InputProps,
} from "@mui/material";

import { IReactFormHookProps } from "@/constants/types";

export interface ITextFieldUiKitProps
  extends BaseTextFieldProps,
    IReactFormHookProps {
  onChange?: (value: string) => void;
  InputProps?:
    | Partial<FilledInputProps>
    | Partial<OutlinedInputProps>
    | Partial<InputProps>
    | undefined;
}

export const TextFieldUI: FC<ITextFieldUiKitProps> = ({
  register,
  onChange,
  validation,
  name,
  InputProps,
  required,
  label,
  ...props
}) => {
  const registerProps = register && name && register(name, validation);
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    if (!onChange) return;

    onChange(e.target.value);
  };

  return (
    <TextField
      size="small"
      className="w-full"
      slotProps={{ input: InputProps }}
      onChange={onChangeHandler}
      label={
        required ? (
          <div className="flex gap-1">
            {label}
            <span className="text-red-500 text-[1rem]">*</span>
          </div>
        ) : (
          label
        )
      }
      {...props}
      {...registerProps}
    />
  );
};
