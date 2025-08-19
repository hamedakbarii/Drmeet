import { WeekDays } from "@/constants/enums/weekDays";

export interface IGetDoctorNearestReserveTimeResponse {
  id: string;
  startTime: string;
  dayOfWeek: WeekDays;
  isToday: boolean;
}
