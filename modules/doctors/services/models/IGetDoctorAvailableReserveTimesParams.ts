import { WeekDays } from "@/constants/enums/weekDays";

export interface IGetDoctorAvailableReserveTimesParams {
  DoctorId: string;
  DayOfWeek?: WeekDays;
  Date?: string;
}
