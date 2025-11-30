import { IGetLayoutItemsListResponse } from "@/modules/dashboard/services/models/IGetLayoutItemsListResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICenterCustomizationCtx {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  layoutItemsList: IGetLayoutItemsListResponse | null;
  pageNumber: number;
  doctorId: number | null;
  selectedlayoutItem: IGetLayoutItemsListResponse["list"][number] | null;
}

interface IActions {
  setPageNumber: Dispatch<SetStateAction<number>>;
  setDoctorId: Dispatch<SetStateAction<number | null>>;
  setSelectedlayoutItem: Dispatch<
    SetStateAction<IGetLayoutItemsListResponse["list"][number] | null>
  >;
}

interface IHandlers {
  getLayoutItems: () => Promise<void>;
}
