import { AppointmentType } from "@/constants/enums";

export interface IGetCenterSettingsResponse {
  appointmentType: AppointmentType;
  defaultDoctorFullName?: string;
  defaultDoctorId?: number;
  isCloud?: boolean;
  ipAddress?: string;
  secretKey: string;
}
