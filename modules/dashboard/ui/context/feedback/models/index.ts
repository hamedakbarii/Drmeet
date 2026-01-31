import { IGetFeedBackResponse } from "@/modules/dashboard/services/models/IGetFeedBackResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

interface IStates {
  isLoading: boolean;
  feedbackList: IGetFeedBackResponse | null;
  selectedFeedback: IGetFeedBackResponse["list"][number] | null;
  pageNumber: number;
  title: string;
  actions: {
    add: boolean;
  };
}

interface IActions {
  setTitle: Dispatch<SetStateAction<string>>;
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedFeedback: Dispatch<
    SetStateAction<IGetFeedBackResponse["list"][number] | null>
  >;
  setActions: Dispatch<
    SetStateAction<{
      add: boolean;
    }>
  >;
}

interface IHandlers {
  getFeedbackList: (reset?: boolean) => Promise<void>;
}
