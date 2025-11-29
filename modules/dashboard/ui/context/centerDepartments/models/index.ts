import { Dispatch, SetStateAction } from "react";

import { IGetCenterDepartmentsResponse } from "@/modules/dashboard/services/models/IGetCenterDepartmentsResponse";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  departmentsList: IGetCenterDepartmentsResponse | null;
  title: string;
  pageNumber: number;
  selectedDepartment: IGetCenterDepartmentsResponse["list"][number] | null;
}

interface IActions {
  setTitle: Dispatch<SetStateAction<string>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedDepartment: Dispatch<
    SetStateAction<IGetCenterDepartmentsResponse["list"][number] | null>
  >;
}

interface IHandlers {
  getCenterDepartmentsList: (reset?: boolean) => Promise<void>;
}
