import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";
import { IGender } from "@/constants/enums/gender";
import { OrderByType } from "@/constants/enums/orderByType";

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
  OrderByType?: OrderByType;
  PageNumber?: number;
  PageSize?: number;
}
