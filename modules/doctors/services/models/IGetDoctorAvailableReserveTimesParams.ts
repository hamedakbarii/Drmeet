import { WeekDays } from "@/constants/enums";

export interface IGetDoctorAvailableReserveTimesParams {
  DoctorId: number;
  DayOfWeek?: WeekDays;
  Date?: string;
}
