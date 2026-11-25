import { Status } from "@/constants/enums";
import { IGetAvailableServiceByIdResponse } from "@/modules/dashboard/services/models/IGetAvailableServiceByIdResponse";
import { IGetAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetAvailableServicesResponse";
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
  availableServicesList: IGetAvailableServicesResponse | null;
  centerServicesList: IGetCenterAvailableService | null;
  availableService: IGetAvailableServiceByIdResponse | null;
  selectedAvailableService:
    | IGetAvailableServicesResponse["list"][number]
    | IGetCenterAvailableService["list"][number]
    | null;
  title: string;
  status: Status | null;
  selectedServices: number[];
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedAvailableService: Dispatch<
    SetStateAction<
      | IGetAvailableServicesResponse["list"][number]
      | IGetCenterAvailableService["list"][number]
      | null
    >
  >;
  setTitle: Dispatch<SetStateAction<string>>;
  setStatus: Dispatch<SetStateAction<Status | null>>;
  setAvailableService: Dispatch<
    SetStateAction<IGetAvailableServiceByIdResponse | null>
  >;
  setSelectedServices: Dispatch<SetStateAction<number[]>>;
  setCenterServicesList: Dispatch<
    SetStateAction<IGetCenterAvailableService | null>
  >;
};
type IHandlers = {
  getServicesByAdmin: (reset?: boolean) => Promise<void>;
  getServicesByCenter: (reset?: boolean) => Promise<void>;
  getServiceById: () => Promise<void>;
  deleteService: (servicesAvailableId: number) => Promise<void>;
};
