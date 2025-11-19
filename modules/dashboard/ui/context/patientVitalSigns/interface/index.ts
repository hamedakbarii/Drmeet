import { IGetPatientVitalSignsResponse } from "@/modules/dashboard/services/models/IGetPatientVitalSignsResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  handlers: IHandlers;
  actions: IActions;
}

interface IStates {
  isLoading: boolean;
  vitalSignsList: IGetPatientVitalSignsResponse | null;
  selectedVitalSign: IGetPatientVitalSignsResponse["list"][number] | null;
  pageNumber: number;
  centerId: number | null;
}

interface IActions {
  setSelectedVitalSign: Dispatch<
    SetStateAction<IGetPatientVitalSignsResponse["list"][number] | null>
  >;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setCenterId: Dispatch<SetStateAction<number | null>>;
}

interface IHandlers {
  getVitalSignsList: () => Promise<void>;
}
