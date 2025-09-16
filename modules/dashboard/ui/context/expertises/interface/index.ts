import { IGetExpertiseByIdResponse } from "@/modules/dashboard/services/models/IGetExpertiseByIdResponse";
import { IGetExpertisesResponse } from "@/modules/dashboard/services/models/IGetExpertisesResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  expertiseList: IGetExpertisesResponse | null;
  expertise: IGetExpertiseByIdResponse | null;
  selectedExpertise: IGetExpertisesResponse["list"][number] | null;
  title: string;
};
type IActions = {
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedExpertise: Dispatch<
    SetStateAction<IGetExpertisesResponse["list"][number] | null>
  >;
  setTitle: Dispatch<SetStateAction<string>>;
  setExpertise: Dispatch<SetStateAction<IGetExpertiseByIdResponse | null>>;
};
type IHandlers = {
  getExpertiseList: (reset?: boolean) => Promise<void>;
  getExpertise: () => Promise<void>;
};
