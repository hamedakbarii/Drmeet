import { WeekDays } from "@/constants/enums/weekDays";

export interface IGetDoctorAvailableReserveTimesParams {
  DoctorId: number;
  DayOfWeek?: WeekDays;
  Date?: string;
}
