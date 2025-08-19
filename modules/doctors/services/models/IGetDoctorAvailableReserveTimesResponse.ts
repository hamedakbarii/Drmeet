import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { ShiftType } from "@/constants/enums/shiftType";

type ITurnTime = {
  timeId: string;
  startTime: string;
  endTime: string;
  isShiftAvailable: boolean;
};

export type IGetDoctorAvailableReserveTimesResponse = Record<
  ShiftType,
  {
    shiftId: string;
    activityStatus: ShiftActivityStatus;
    turnTimes: ITurnTime[];
  }
>;
