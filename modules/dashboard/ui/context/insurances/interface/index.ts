import { Status } from "@/constants/enums/status";
import { IGetAvailableServiceByIdResponse } from "@/modules/dashboard/services/models/IGetAvailableServiceByIdResponse";
import { IGetInsuranceByIdResponse } from "@/modules/dashboard/services/models/IGetInsuranceByIdResponse";
import { IGetInsurancesResponse } from "@/modules/dashboard/services/models/IGetInsurancesResponse";
import { Dispatch, RefObject, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  insurancesList: IGetInsurancesResponse | null;
  insurance: IGetInsuranceByIdResponse | null;
  selectedInsurance: IGetInsurancesResponse["list"][number] | null;
  title: string;
  isBaseInsurance: Status;
  selectedInsurances: string[];
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setInsurancesList: Dispatch<SetStateAction<IGetInsurancesResponse | null>>;
  setSelectedInsurance: Dispatch<
    SetStateAction<IGetInsurancesResponse["list"][number] | null>
  >;
  setTitle: Dispatch<SetStateAction<string>>;
  setIsBaseInsurance: Dispatch<SetStateAction<Status>>;
  setInsurance: Dispatch<SetStateAction<IGetInsuranceByIdResponse | null>>;
  setSelectedInsurances: Dispatch<SetStateAction<string[]>>;
};
type IHandlers = {
  getInsurancesList: (values: {
    reset?: boolean;
    isBaseInsuranceForce?: boolean;
  }) => void;
  getInsurance: () => Promise<void>;
};
