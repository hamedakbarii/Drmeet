import { IGetIranCitiesResponse } from "@/modules/dashboard/services/models/IGetIranCitiesResponse";
import { IGetIranCityByIdResponse } from "@/modules/dashboard/services/models/IGetIranCityByIdResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  citiesList: IGetIranCitiesResponse | null;
  selectedCity: IGetIranCitiesResponse["list"][number] | null;
  city: IGetIranCityByIdResponse | null;
  title: string;
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedCity: Dispatch<
    SetStateAction<IGetIranCitiesResponse["list"][number] | null>
  >;
  setCity: Dispatch<SetStateAction<IGetIranCityByIdResponse | null>>;
  setTitle: Dispatch<SetStateAction<string>>;
};
type IHandlers = {
  getCities: (reset?: boolean) => Promise<void>;
  getCityById: () => Promise<void>;
};
