import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IGetConsultationRequestByIdResponse } from "@/modules/dashboard/services/models/IGetConsultationRequestByIdResponse";
import { IGetConsultationRequestsResponse } from "@/modules/dashboard/services/models/IGetConsultationRequestsResponse";
import React, { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isConsultationListLoading: boolean;
  isConsultationLoading: boolean;
  consultationList: IGetConsultationRequestsResponse | null;
  consultation: IGetConsultationRequestByIdResponse | null;
  selectedConsultation: IGetConsultationRequestsResponse["list"][number] | null;
  pageNumber: number;
  center: ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  > | null;
}
interface IActions {
  setConsultation: Dispatch<
    SetStateAction<IGetConsultationRequestByIdResponse | null>
  >;
  setSelectedConsultation: Dispatch<
    SetStateAction<IGetConsultationRequestsResponse["list"][number] | null>
  >;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setCenter: Dispatch<
    SetStateAction<ICustomAutoCompleteOptions<
      string,
      number,
      never,
      string | null
    > | null>
  >;
}
interface IHandlers {
  getConsultaionList: (values: { reset?: boolean }) => void;
  getConsultaion: (id: number) => void;
}
