import { OrderByType } from "@/constants/enums";

export interface IGetCenterDoctorsSelectListParams {
  Q?: string;
  CenterId?: number;
  ExpertiseId?: number;
  OrderByType?: OrderByType;
  CityId?: number;
  PageNumber?: number;
  PageSize?: number;
}
