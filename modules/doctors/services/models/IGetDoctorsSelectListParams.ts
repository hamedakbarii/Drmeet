import { OrderByType } from "@/constants/enums";

export interface IGetDoctorsSelectListParams {
  CityId?: number;
  ExpertiseId?: number;
  Q?: string;
  CenterId?: number;
  PatientId?: number;
  OrderByType?: OrderByType;
  PageNumber?: number;
  PageSize?: number;
  status? : boolean;
}
