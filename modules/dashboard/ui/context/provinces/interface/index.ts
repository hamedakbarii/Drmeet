import { IGetIranProvinceByIdResponse } from "@/modules/dashboard/services/models/IGetIranProvinceByIdResponse";
import { IGetIranProvincesResponse } from "@/modules/dashboard/services/models/IGetIranProvincesResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  provincesList: IGetIranProvincesResponse | null;
  selectedProvince: IGetIranProvincesResponse["list"][number] | null;
  province: IGetIranProvinceByIdResponse | null;
  title: string;
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedProvince: Dispatch<
    SetStateAction<IGetIranProvincesResponse["list"][number] | null>
  >;
  setProvince: Dispatch<SetStateAction<IGetIranProvinceByIdResponse | null>>;
  setTitle: Dispatch<SetStateAction<string>>;
};
type IHandlers = {
  getProvinces: (reset?: boolean) => Promise<void>;
  getProvinceById: () => Promise<void>;
};
