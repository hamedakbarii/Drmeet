import { Dispatch, SetStateAction } from "react";
import {
  ICustomGetDoctorsShiftsResponse,
  IShift,
} from "../doctorShiftProvider";
import { IGetCenterDoctorShiftsResponse } from "@/modules/dashboard/services/models/IGetCenterDoctorShiftsResponse";

export interface ICenterDoctorShiftCtx {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  doctorInfo: IGetCenterDoctorShiftsResponse["doctorInfo"] | null;
  shifts: ICustomGetDoctorsShiftsResponse[] | null;
  selectedShift: IShift | null;
}
interface IActions {
  setSelectedShift: Dispatch<SetStateAction<IShift | null>>;
}
interface IHandlers {
  getShifts: () => Promise<void>;
}
