import { IGetDoctorSlidersResponse } from "@/common/services/models/IGetDoctorSlidersResponse";
import { Dispatch, SetStateAction } from "react";

export interface IDoctorSlidersCtx {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  doctorSlidersList: IGetDoctorSlidersResponse | null;
  selectedDoctorSlider: IGetDoctorSlidersResponse["list"][number] | null;
};
type IActions = {
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedDoctorSlider: Dispatch<
    SetStateAction<IGetDoctorSlidersResponse["list"][number] | null>
  >;
};
type IHandlers = {
  getSliders: () => Promise<void>;
};
