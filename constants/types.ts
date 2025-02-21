import { FieldValues, RegisterOptions, UseFormRegister } from "react-hook-form";

export interface IReactFormHookProps {
  validation?: Pick<
    RegisterOptions<FieldValues>,
    "maxLength" | "minLength" | "validate" | "required"
  >;
  register?: UseFormRegister<FieldValues>;
  name?: string;
}
