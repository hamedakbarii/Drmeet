import { Dispatch, SetStateAction } from "react";

import { LayoutPageType } from "@/constants/enums";
import { IGetLayoutItemsResponse } from "@/modules/dashboard/services/models/IGetLayoutItemsResponse";

export interface IAdminCustomizationCtx {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  layoutItemsList: IGetLayoutItemsResponse | null;
  pageNumber: number;
  selectedLayoutItem: IGetLayoutItemsResponse["list"][number] | null;
  pageType: LayoutPageType | null;
}

interface IActions {
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedLayoutItem: Dispatch<
    SetStateAction<IGetLayoutItemsResponse["list"][number] | null>
  >;
  setPageType: Dispatch<SetStateAction<LayoutPageType | null>>;
}

interface IHandlers {
  getLayoutItemsList: () => Promise<void>;
}
