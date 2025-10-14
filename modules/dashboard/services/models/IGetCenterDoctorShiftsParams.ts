import { WeekDays } from "@/constants/enums/weekDays";

export interface IGetCenterDoctorShiftsParams {
  CenterId: number;
  DoctorId: number;
  DayOfWeek?: WeekDays;
}
