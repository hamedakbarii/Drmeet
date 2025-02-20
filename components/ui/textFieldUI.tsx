import {
  TextField,
  BaseTextFieldProps,
  FilledInputProps,
  OutlinedInputProps,
  InputProps,
} from "@mui/material";
import { ChangeEvent, FC } from "react";
import { FieldValues, RegisterOptions, UseFormRegister } from "react-hook-form";

interface IReactFormHookProps {
  validation?: Pick<
    RegisterOptions<FieldValues>,
    "maxLength" | "minLength" | "validate" | "required"
  >;
  register?: UseFormRegister<FieldValues>;
  name?: string;
}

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
      {...props}
      {...registerProps}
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
    />
  );
};
