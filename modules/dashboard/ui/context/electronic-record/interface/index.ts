import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
}

interface IStates {
  centerId: number | null;
  isSearching: boolean;
  isInitialLoading: any;
}
interface IActions {
  setCenterId: Dispatch<SetStateAction<number | null>>;
  setIsSearching: Dispatch<SetStateAction<boolean>>;
  setIsInitialLoading: Dispatch<SetStateAction<any>>;
}
