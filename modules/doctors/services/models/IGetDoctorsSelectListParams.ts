import { OrderByType } from "@/constants/enums";

export interface IGetDoctorsSelectListParams {
  CityId?: string;
  ExpertiseId?: string;
  Q?: string;
  OrderByType?: OrderByType;
  PageNumber?: number;
  PageSize?: number;
}
