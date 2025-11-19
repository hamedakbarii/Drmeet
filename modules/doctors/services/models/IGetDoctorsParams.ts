import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";
import { IGender } from "@/constants/enums/gender";

export interface IGetDoctorsParams {
  CenterType?: CenterOwnershipTypes;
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
