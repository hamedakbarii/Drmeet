import { IServiceAvailable } from "@/common/services/models/IGetUserDetailResponse";
import { IPagination } from "@/constants/types";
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
  centerServices: { list: IServiceAvailable[]; pagination: IPagination } | null;
  selectedCenterService: IServiceAvailable | null;
  title: string;
  selectedServices: string[];
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedCenterService: Dispatch<SetStateAction<IServiceAvailable | null>>;
  setTitle: Dispatch<SetStateAction<string>>;
  setSelectedServices: Dispatch<SetStateAction<string[]>>;
};
type IHandlers = {
  onSearch: () => void;
};
