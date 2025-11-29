import { Dispatch, SetStateAction } from "react";

import { Status } from "@/constants/enums/status";
import { IGetCenterActivityTypeByIdResponse } from "@/modules/dashboard/services/models/IGetCenterActivityTypeByIdResponse";
import { IGetCenterActivityTypesResponse } from "@/modules/dashboard/services/models/IGetCenterActivityTypesResponse";
import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  centerActivityTypeList: IGetCenterActivityTypesResponse | null;
  centerActivityType: IGetCenterActivityTypeByIdResponse | null;
  selectedCenterActivityType:
    | IGetCenterActivityTypesResponse["list"][number]
    | null;
  status: Status;
  title: string;
  centerType: CenterOwnershipTypes;
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedCenterActivityType: Dispatch<
    SetStateAction<IGetCenterActivityTypesResponse["list"][number] | null>
  >;
  setStatus: Dispatch<SetStateAction<Status>>;
  setTitle: Dispatch<SetStateAction<string>>;
  setCenterActivityType: Dispatch<
    SetStateAction<IGetCenterActivityTypeByIdResponse | null>
  >;
  setCenterType: Dispatch<SetStateAction<CenterOwnershipTypes>>;
};
type IHandlers = {
  getCenterAcitivyTypeList: (reset?: boolean) => Promise<void>;
  getCenterActivityType: () => Promise<void>;
};
