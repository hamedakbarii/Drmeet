import { WeekDays } from "@/constants/enums/weekDays";

export interface IGetCenterDoctorShiftsParams {
  CenterId: string;
  DoctorId: string;
  DayOfWeek?: WeekDays;
}
