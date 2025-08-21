import { WeekDays } from "@/constants/enums/weekDays";

export interface IGetDoctorNearestReserveTimeResponse {
  shiftId: string;
  timeId: string;
  startTime: string;
  dayOfWeek: WeekDays;
  isToday: boolean;
  date: string;
}
