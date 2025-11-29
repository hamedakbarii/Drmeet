import { Dispatch, SetStateAction } from "react";
import {
  ICustomGetDoctorsShiftsResponse,
  IShift,
} from "../doctorShiftProvider";

export interface IDoctorShiftCtx {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  shifts: ICustomGetDoctorsShiftsResponse[] | null;
  selectedShift: IShift | null;
}
interface IActions {
  setSelectedShift: Dispatch<SetStateAction<IShift | null>>;
}
interface IHandlers {
  getShifts: () => Promise<void>;
}
