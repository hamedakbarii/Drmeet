import { WeekDays } from "@/constants/enums/weekDays";

export interface IGetDoctorNearestReserveTimeResponse {
  shiftId: number;
  timeId: number;
  startTime: string;
  dayOfWeek: WeekDays;
  isToday: boolean;
  date: string;
}
