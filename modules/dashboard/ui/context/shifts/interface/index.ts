import { Dispatch, SetStateAction } from "react";
import { ICustomGetDoctorsShiftsResponse } from "..";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  shifts: ICustomGetDoctorsShiftsResponse[] | null;
  selectedDay: ICustomGetDoctorsShiftsResponse | null;
}
interface IActions {
  setSelectedDay: Dispatch<SetStateAction<ICustomGetDoctorsShiftsResponse | null>>;
}
interface IHandlers {
  getShifts: () => Promise<void>;
}
