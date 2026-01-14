import { WeekDays } from "@/constants/enums";

export interface IGetCenterDoctorShiftsParams {
  CenterId: number;
  DoctorId: number;
  DepartmentId: number;
  DayOfWeek?: WeekDays;
}
