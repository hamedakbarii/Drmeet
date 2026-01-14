import { ShiftActivityStatus, ShiftType, WeekDays } from "@/constants/enums";

export interface ICreateDoctorShiftBody {
  centerId?: number;
  departmentId: number;
  doctorId?: number;
  description?: string;
  startTime: string;
  endTime: string;
  meetTime: number;
  activityStatus: ShiftActivityStatus;
  shiftType: ShiftType;
  dayOfWeek: WeekDays;
}
