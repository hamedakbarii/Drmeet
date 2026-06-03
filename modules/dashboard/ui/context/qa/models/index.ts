import { IGetQAResponse } from "@/modules/dashboard/services/models/IGetQAResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  qaList: IGetQAResponse | null;
  selectedQA: IGetQAResponse["list"][number] | null;
  pageNumber: number;
  title: string;
  actions: {
    add: boolean;
    edit: boolean;
  };
}

interface IActions {
  setTitle: Dispatch<SetStateAction<string>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedQA: Dispatch<
    SetStateAction<IGetQAResponse["list"][number] | null>
  >;
  setActions: Dispatch<
    SetStateAction<{
      add: boolean;
      edit: boolean;
    }>
  >;
}

interface IHandlers {
  getQAList: (reset?: boolean) => Promise<void>;
}
