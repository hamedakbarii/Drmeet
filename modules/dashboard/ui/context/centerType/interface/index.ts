import { Dispatch, SetStateAction } from "react";

import { Status } from "@/constants/enums/status";
import { IGetCenterTypeByIdResponse } from "@/modules/dashboard/services/models/IGetCenterTypeByIdResponse";
import { IGetCenterTypesResponse } from "@/modules/dashboard/services/models/IGetCenterTypesResponse";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  centerTypeList: IGetCenterTypesResponse | null;
  centerType: IGetCenterTypeByIdResponse | null;
  selectedCenterType: IGetCenterTypesResponse["list"][number] | null;
  status: Status;
  title: string;
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedCenterType: Dispatch<
    SetStateAction<IGetCenterTypesResponse["list"][number] | null>
  >;
  setStatus: Dispatch<SetStateAction<Status>>;
  setTitle: Dispatch<SetStateAction<string>>;
  setCenterType: Dispatch<SetStateAction<IGetCenterTypeByIdResponse | null>>;
};
type IHandlers = {
  getCenterTypeList: (reset?: boolean) => Promise<void>;
  getCenterType: () => Promise<void>;
};
