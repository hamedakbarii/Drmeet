import { Status } from "@/constants/enums/status";
import { IGetAvailableServiceByIdResponse } from "@/modules/dashboard/services/models/IGetAvailableServiceByIdResponse";
import { IGetAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetAvailableServicesResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  availableServicesList: IGetAvailableServicesResponse | null;
  availableService: IGetAvailableServiceByIdResponse | null;
  selectedAvailableService:
    | IGetAvailableServicesResponse["list"][number]
    | null;
  title: string;
  status: Status;
  selectedServices: string[];
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedAvailableService: Dispatch<
    SetStateAction<IGetAvailableServicesResponse["list"][number] | null>
  >;
  setTitle: Dispatch<SetStateAction<string>>;
  setStatus: Dispatch<SetStateAction<Status>>;
  setAvailableService: Dispatch<
    SetStateAction<IGetAvailableServiceByIdResponse | null>
  >;
  setSelectedServices: Dispatch<SetStateAction<string[]>>;
};
type IHandlers = {
  getServices: (reset?: boolean) => Promise<void>;
  getServiceById: () => Promise<void>;
};
