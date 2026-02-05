import { Dispatch, SetStateAction } from "react";
import { Status } from "@/constants/enums";
import { IGetDoctorAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetDoctorAvailableServicesResponse";
import { ItemType } from "..";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  servicesList: IGetDoctorAvailableServicesResponse | null;
  selectedService: ItemType | null;
  title: string;
  status: Status | null;
};
type IActions = {
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedService: Dispatch<SetStateAction<ItemType | null>>;
  setTitle: Dispatch<SetStateAction<string>>;
  setStatus: Dispatch<SetStateAction<Status | null>>;
};
type IHandlers = {
  getServices: (values: { reset?: boolean }) => void;
};
