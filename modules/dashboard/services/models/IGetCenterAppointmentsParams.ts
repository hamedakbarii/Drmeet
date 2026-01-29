import { AppointmentType } from "@/constants/enums";

export interface IGetCenterAppointmentsParams {
  AppointmentType: AppointmentType;
  CenterId: number;
  DoctorId?: number;
  PatientId?: number;
  From?: string;
  UpTo?: string;
  PageNumber?: number;
  PageSize?: number;
}
