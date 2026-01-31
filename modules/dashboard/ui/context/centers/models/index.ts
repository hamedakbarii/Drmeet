import { IGetCenterResponse } from "@/common/services/models/IGetCenterResponse";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import React from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  centersList: IGetCenterResponse | null;
  title: string;
  doctor: ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  > | null;
  centerType: ICustomAutoCompleteOptions<string, number> | null;
  city: ICustomAutoCompleteOptions<string, number> | null;
  province: ICustomAutoCompleteOptions<string, number> | null;
  pageNumber: number;
  selectedCenter: IGetCenterResponse["list"][number] | null;
}

interface IActions {
  setTitle: React.Dispatch<React.SetStateAction<string>>;
  setDoctor: React.Dispatch<
    React.SetStateAction<ICustomAutoCompleteOptions<
      string,
      number,
      never,
      string | null
    > | null>
  >;
  setCenterType: React.Dispatch<
    React.SetStateAction<ICustomAutoCompleteOptions<string, number> | null>
  >;
  setCity: React.Dispatch<
    React.SetStateAction<ICustomAutoCompleteOptions<string, number> | null>
  >;
  setProvince: React.Dispatch<
    React.SetStateAction<ICustomAutoCompleteOptions<string, number> | null>
  >;
  setPageNumber: React.Dispatch<React.SetStateAction<number>>;
  setSelectedCenter: React.Dispatch<
    React.SetStateAction<IGetCenterResponse["list"][number] | null>
  >;
}

interface IHandlers {
  getCentersList: (params: { reset?: boolean }) => void;
}
