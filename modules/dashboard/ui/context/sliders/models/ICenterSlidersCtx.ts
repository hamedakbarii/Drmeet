import { IGetCenterSlidersResponse } from "@/common/services/models/IGetCenterSlidersResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICenterSlidersCtx {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  centerSlidersList: IGetCenterSlidersResponse | null;
  selectedCenterSlider: IGetCenterSlidersResponse["list"][number] | null;
};
type IActions = {
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedCenterSlider: Dispatch<
    SetStateAction<IGetCenterSlidersResponse["list"][number] | null>
  >;
};
type IHandlers = {
  getSliders: () => Promise<void>;
};
