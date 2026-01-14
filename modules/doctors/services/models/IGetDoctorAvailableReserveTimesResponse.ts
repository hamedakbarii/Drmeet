import { ShiftActivityStatus } from "@/constants/enums";
import { ShiftType } from "@/constants/enums";

interface ITurnTime {
  timeId: number;
  startTime: string;
  endTime: string;
  isShiftAvailable: boolean;
}

export type IGetDoctorAvailableReserveTimesResponse = Record<
  ShiftType,
  {
    date: string;
    shiftId: number;
    activityStatus: ShiftActivityStatus;
    turnTimes: ITurnTime[];
  }
>;
