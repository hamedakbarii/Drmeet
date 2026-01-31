import { DoctorServiceType } from "@/constants/enums";

export interface IGetDoctorTariffsParams {
  DoctorId?: number;
  CenterId?: number;
  ServiceType?: DoctorServiceType;
  IsAvailable?: boolean;
  PageNumber?: number;
  PageSize?: number;
}
