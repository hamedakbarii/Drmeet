import { WeekDays } from "@/constants/enums/weekDays";

export interface IGetCenterDoctorShiftsParams {
  CenterId: number;
  DoctorId: number;
  DepartmentId: number;
  DayOfWeek?: WeekDays;
}
