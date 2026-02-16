import { AppointmentType } from "@/constants/enums";

export interface IGetCenterSettingsResponse {
  appointmentType: AppointmentType;
  defaultDoctorFullName: string | null;
  defaultDoctorId: number | null;
}
