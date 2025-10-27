import { CenterTypes } from "@/constants/enums/centerTypes";
import { IGender } from "@/constants/enums/gender";

export interface IGetDoctorsParams {
  CenterType?: CenterTypes;
  Name?: string;
  WorkDays?: number[];
  ProvinceId?: number;
  CityId?: number;
  ServiceId?: number;
  Gender?: IGender;
  ExpertiseId?: number;
  Score?: number;
  PageNumber?: number;
  PageSize?: number;
}
