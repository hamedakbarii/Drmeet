import { FieldValues, RegisterOptions, UseFormRegister } from "react-hook-form";

export type SearchParamsTypes = {
  doctorName: string;
  province: string;
  city: string;
  serviceName: string;
};
export interface IReactFormHookProps {
  validation?: Pick<
    RegisterOptions<FieldValues>,
    "maxLength" | "minLength" | "validate" | "required"
  >;
  register?: UseFormRegister<FieldValues>;
  name?: string;
}
