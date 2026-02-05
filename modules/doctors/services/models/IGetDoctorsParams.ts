import { OrderByType, IGender, CenterOwnershipTypes } from "@/constants/enums";

export interface IGetDoctorsParams {
  CenterType?: CenterOwnershipTypes;
  Name?: string;
  WorkDays?: number[];
  ProvinceId?: number;
  CenterId?: number;
  CityId?: number;
  ServiceId?: number;
  Gender?: IGender;
  ExpertiseId?: number;
  Score?: number;
  OrderByType?: OrderByType;
  PageNumber?: number;
  PageSize?: number;
}
