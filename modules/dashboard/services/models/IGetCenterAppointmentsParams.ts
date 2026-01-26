import { AppType } from "@/constants/enums";

export interface IGetCenterAppointmentsParams {
  AppType: AppType;
  CenterId: number;
  DoctorId?: number;
  PatientId?: number;
  From?: string;
  UpTo?: string;
  PageNumber?: number;
  PageSize?: number;
}
