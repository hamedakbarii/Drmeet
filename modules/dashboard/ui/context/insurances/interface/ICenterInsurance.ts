import { Status } from "@/constants/enums/status";
import { IGetInsuranceByIdResponse } from "@/modules/dashboard/services/models/IGetInsuranceByIdResponse";
import { IGetInsurancesResponse } from "@/modules/dashboard/services/models/IGetInsurancesResponse";
import { Dispatch, SetStateAction } from "react";
import { ICenterInsuranceContracts } from "../centerInsurancesCtx";

export interface ICenterInsuranceValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  centerInsurancesList: ICenterInsuranceContracts | null;
  selectedCenterInsurance: ICenterInsuranceContracts["list"][number] | null;
  title: string;
  isBaseInsurance: Status;
  selectedBaseInsurances: number[];
  selectedSupplementInsurances: number[];
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedCenterInsurance: Dispatch<
    SetStateAction<ICenterInsuranceContracts["list"][number] | null>
  >;
  setTitle: Dispatch<SetStateAction<string>>;
  setIsBaseInsurance: Dispatch<SetStateAction<Status>>;
  setSelectedBaseInsurances: Dispatch<SetStateAction<number[]>>;
  setSelectedSupplementInsurances: Dispatch<SetStateAction<number[]>>;
};
type IHandlers = {
  getInsurancesList: (reset?: boolean) => Promise<void>;
};
