import { IGender } from "@/constants/enums/gender";

export interface IGetDoctorsParams {
  Name?: string;
  WorkDays?: number[];
  ProvinceId?:string
  CityId?: string;
  ServiceId?: number;
  Gender?: IGender;
  ExpertiseId?: string;
  Score?: number;
  PageNumber?: number;
  PageSize?: number;
}
