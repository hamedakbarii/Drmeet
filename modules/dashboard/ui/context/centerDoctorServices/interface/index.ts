import { Dispatch, SetStateAction } from "react";
import { IGetCenterAvailableService } from "..";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  centerDoctorServicesList: IGetCenterAvailableService | null;
  title: string;
  selectedService: IGetCenterAvailableService["list"][number] | null;
  selectedServices: string[];
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setTitle: Dispatch<SetStateAction<string>>;
  setSelectedServices: Dispatch<SetStateAction<string[]>>;
  setCenterDoctorServicesList: Dispatch<
    SetStateAction<IGetCenterAvailableService | null>
  >;
  setSelectedService: Dispatch<
    SetStateAction<IGetCenterAvailableService["list"][number] | null>
  >;
};
type IHandlers = {
  getServices: (reset?: boolean) => Promise<void>;
};
