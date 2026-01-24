import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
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
  doctorTariffsList: IGetDoctorTariffsResponse | null;
  doctorTariff: IGetDoctorTariffsByIdResponse | null;
  selectedDoctorTariff: IGetDoctorTariffsResponse["list"][number] | null;
  doctor: ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  > | null;
  center: ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  > | null;
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedDoctorTariff: Dispatch<
    SetStateAction<IGetDoctorTariffsResponse["list"][number] | null>
  >;
  setDoctor: Dispatch<
    SetStateAction<ICustomAutoCompleteOptions<
      string,
      number,
      never,
      string | null
    > | null>
  >;
  setDoctorTariff: Dispatch<
    SetStateAction<IGetDoctorTariffsByIdResponse | null>
  >;
  setCenter: Dispatch<
    SetStateAction<ICustomAutoCompleteOptions<
      string,
      number,
      never,
      string | null
    > | null>
  >;
};
type IHandlers = {
  getTariffs: (reset?: boolean) => Promise<void>;
  getTariffById: () => Promise<void>;
};
