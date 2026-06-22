"use client";

import qs from "query-string";
import { ChangeEvent, FC, useState } from "react";
import {
  TextField,
  BaseTextFieldProps,
  FilledInputProps,
  OutlinedInputProps,
  InputProps,
} from "@mui/material";

import { IReactFormHookProps } from "@/constants/types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export interface ITextFieldUiKitProps
  extends BaseTextFieldProps, IReactFormHookProps {
  onChange?: (value: string) => void;
  queryKey?: string;
  debounced?: boolean;
  delay?: number;
  slotProps?: any;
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
  queryKey,
  debounced,
  slotProps,
  delay = 700,
  ...props
}) => {
  const [timerId, setTimerId] = useState<NodeJS.Timeout>();

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const defaultValue = queryKey ? searchParams.get(queryKey) || "" : "";

  const registerProps = register && name && register(name, validation);
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    if (debounced && queryKey) {
      timerId && clearTimeout(timerId);

      const tId = setTimeout(() => {
        const url = qs.stringifyUrl(
          {
            url: pathname,
            query: {
              [queryKey]: e.target.value,
            },
          },
          {
            skipNull: true,
            skipEmptyString: true,
          },
        );

        router.push(url);
      }, delay);

      setTimerId(tId);
    }

    if (!onChange) return;

    onChange(e.target.value);
  };

  if ((debounced && !queryKey) || (!debounced && queryKey))
    console.warn(
      "You're using the TextFieldUI debounce feature in the wrong order(you must provide both 'debounce' and 'queryKey')",
    );

  return queryKey ? (
    <TextField
      defaultValue={defaultValue}
      size="small"
      className="w-full border focus:!border-primary"
      slotProps={{ input: InputProps, ...slotProps }}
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
  ) : (
    <TextField
      size="small"
      className="w-full focus:!border focus:!border-red-500"
      slotProps={{ input: InputProps, ...slotProps }}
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
