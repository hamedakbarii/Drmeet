import { IGetPatientDiseasesResponse } from "@/modules/dashboard/services/models/IGetPatientDiseasesResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  handlers: IHandlers;
  actions: IActions;
}

interface IStates {
  isLoading: boolean;
  diseasesList: IGetPatientDiseasesResponse | null;
  selectedDisease: IGetPatientDiseasesResponse["list"][number] | null;
  pageNumber: number;
  centerId: number | null;
}

interface IActions {
  setSelectedDisease: Dispatch<
    SetStateAction<IGetPatientDiseasesResponse["list"][number] | null>
  >;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setCenterId: Dispatch<SetStateAction<number | null>>;
}

interface IHandlers {
  getDiseaseList: () => Promise<void>;
}
