import { IGender } from "@/constants/gender";

export interface IGetDoctorsParams {
  Name?: string;
  WorkDays?: number[];
  ProvinceId?:string
  CityId?: string;
  ServiceId?: number;
  Gender?: IGender;
  ExpertiseId?: string;
  Score?: number;
  Page?: number;
  PageSize?: number;
}
