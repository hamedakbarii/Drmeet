import { IGetCenterDoctorsResponse } from "@/common/services/models/IGetCenterDoctorsResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  doctorsList: IGetCenterDoctorsResponse | null;
  title: string;
  pageNumber: number;
  selectedDoctor: IGetCenterDoctorsResponse["list"][number] | null;
  actions: {
    add: boolean;
    edit: boolean;
  };
}

interface IActions {
  setTitle: Dispatch<SetStateAction<string>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedDoctor: Dispatch<
    SetStateAction<IGetCenterDoctorsResponse["list"][number] | null>
  >;
  setActions: Dispatch<
    SetStateAction<{
      add: boolean;
      edit: boolean;
    }>
  >;
}

interface IHandlers {
  getCenterDoctorsList: (reset?: boolean) => Promise<void>;
}
