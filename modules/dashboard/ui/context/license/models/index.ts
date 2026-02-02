import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { Status } from "@/constants/enums";
import { IGetLicenseByIdResponse } from "@/modules/dashboard/services/models/IGetLicenseByIdResponse";
import { IGetLicensesResponse } from "@/modules/dashboard/services/models/IGetLicensesResponse";
import React, { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  licensesList: IGetLicensesResponse | null;
  license: IGetLicenseByIdResponse | null;
  selectedLicense: IGetLicensesResponse["list"][number] | null;
  title: string;
  status: ICustomAutoCompleteOptions<string, Status>;
  pageNumber: number;
}
interface IActions {
  setTitle: Dispatch<SetStateAction<string>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedLicense: Dispatch<
    SetStateAction<IGetLicensesResponse["list"][number] | null>
  >;
  setStatus: Dispatch<
    SetStateAction<ICustomAutoCompleteOptions<string, Status>>
  >;
  setLicense: Dispatch<SetStateAction<IGetLicenseByIdResponse | null>>;
}
interface IHandlers {
  getLicensesList: () => void;
  getLicenseItemById: (id: number) => void;
}
