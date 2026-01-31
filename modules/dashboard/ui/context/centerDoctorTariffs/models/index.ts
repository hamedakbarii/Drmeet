import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import {
  DoctorServiceType,
  IDoctorServiceTypeLabel,
  Status,
} from "@/constants/enums";
import { IGetDoctorTariffsByIdResponse } from "@/modules/dashboard/services/models/IGetDoctorTariffsByIdResponse";
import { IGetDoctorTariffsResponse } from "@/modules/dashboard/services/models/IGetDoctorTariffsResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  tariffsList: IGetDoctorTariffsResponse | null;
  tariff: IGetDoctorTariffsByIdResponse | null;
  selectedTariff: IGetDoctorTariffsResponse["list"][number] | null;
  doctorServiceType: ICustomAutoCompleteOptions<
    IDoctorServiceTypeLabel,
    DoctorServiceType
  > | null;
  isAvailable:ICustomAutoCompleteOptions<string, Status> | null
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedTariff: Dispatch<
    SetStateAction<IGetDoctorTariffsResponse["list"][number] | null>
  >;
  setTariff: Dispatch<SetStateAction<IGetDoctorTariffsByIdResponse | null>>;
  setDoctorServiceType: Dispatch<
    SetStateAction<ICustomAutoCompleteOptions<
      IDoctorServiceTypeLabel,
      DoctorServiceType
    > | null>
  >;
  setIsAvailable: Dispatch<
    SetStateAction<ICustomAutoCompleteOptions<string, Status> | null>
  >;
};
type IHandlers = {
  getTariffs: (reset?: boolean) => Promise<void>;
  getTariffById: () => Promise<void>;
};
