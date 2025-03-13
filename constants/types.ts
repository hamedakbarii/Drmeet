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

export interface IGetIranProvinceResponse {
  id: number;
  name: string;
  cities: ICitiesList[];
}

export interface ICitiesList {
  id: number;
  name: string;
}

export interface ExpertiseResponse {
  id: number;
  title: string;
  customCodeId: number;
  customCode: string;
  specializedModules: any;
}

export interface IResGetDepartments {
  id: number;
  title: string;
  callServiceHost?: string;
}

export interface IAcademicDegree {
  id: number;
  title: string;
}

export enum Gender {
  Male = 1,
  Female = 2,
}

export interface PersianMonths {
  monthNumber: number;
  monthName: string;
  persianStartDate: string;
  persianEndDate: string;
  startDate: string;
  endDate: string;
}
