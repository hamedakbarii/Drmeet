import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { ShiftType } from "@/constants/enums/shiftType";
import { WeekDays } from "@/constants/enums/weekDays";

export interface IEditDoctorShiftBody {
  shifts: {
    shiftId: string;
    description?: string;
    startTime: string;
    endTime: string;
    meetTime: number;
    activityStatus: ShiftActivityStatus;
    shiftType: ShiftType;
    dayOfWeek: WeekDays;
    serviceId: string;
  }[];
}
