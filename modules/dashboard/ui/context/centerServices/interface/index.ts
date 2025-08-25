import { IGetCenterServiceByIdResponse } from "@/modules/dashboard/services/models/IGetCenterServiceByIdResponse";
import { IGetCenterServicesResponse } from "@/modules/dashboard/services/models/IGetCenterServicesResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  centerServicesList: IGetCenterServicesResponse | null;
  centerService: IGetCenterServiceByIdResponse | null;
  selectedCenterService: IGetCenterServicesResponse["list"][number] | null;
  title: string;
  status: boolean;
};
type IActions = {
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedCenterService: Dispatch<
    SetStateAction<IGetCenterServicesResponse["list"][number] | null>
  >;
  setTitle: Dispatch<SetStateAction<string>>;
  setStatus: Dispatch<SetStateAction<boolean>>;
  setCenterService: Dispatch<
    SetStateAction<IGetCenterServiceByIdResponse | null>
  >;
};
type IHandlers = {
  getServices: () => Promise<void>;
  getServiceById: () => Promise<void>;
};
