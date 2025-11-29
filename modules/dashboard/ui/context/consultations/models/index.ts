import { IGetDoctorConsultationsByIdResponse } from "@/modules/dashboard/services/models/IGetDoctorConsultationsByIdResponse";
import { IGetDoctorConsultationsResponse } from "@/modules/dashboard/services/models/IGetDoctorConsultationsResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  doctorId: number | null;
  consultationsList: IGetDoctorConsultationsResponse | null;
  selectedConsultation: IGetDoctorConsultationsResponse["list"][number] | null;
  consultation: IGetDoctorConsultationsByIdResponse | null;
  pageNumber: number;
}
interface IActions {
  setSelectedConsulation: Dispatch<
    SetStateAction<IGetDoctorConsultationsResponse["list"][number] | null>
  >;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setDoctorId: Dispatch<SetStateAction<number | null>>;
  setConsultation: Dispatch<
    SetStateAction<IGetDoctorConsultationsByIdResponse | null>
  >;
}
interface IHandlers {
  getConsultationList: (reset?: boolean) => Promise<void>;
  getConsultationById: (id: number) => Promise<void>;
}
