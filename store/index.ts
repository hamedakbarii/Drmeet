"use client";

import { createStore } from "zustand/vanilla";
import { persist, createJSONStorage } from "zustand/middleware";

import { IAppStoreState } from "./models/IAppStoreState";
import { AppStoreKey } from "@/constants/queryKeys";
import { IGetIranProvinceResponse } from "@/services/static/models/IGetIranProvincesResponse";
import { IGetExpertisesResponse } from "@/services/static/models/IGetExpertisesResponse";

type IAppStoreActions = {
  dispatchProvinces: (provinces: IGetIranProvinceResponse[] | null) => void;
  dispatchExpertises: (expertises: IGetExpertisesResponse[] | null) => void;
};

export type IAppStore = IAppStoreState & IAppStoreActions;

const defaultInitState: IAppStoreState = {
  data: {
    provinces: null,
    expertises: null,
  },
};

export const initAppStore = (): IAppStoreState => {
  return defaultInitState;
};

export const createAppStore = (initState: IAppStoreState = defaultInitState) =>
  createStore<IAppStore>()(
    persist(
      (set) => ({
        ...initState,
        dispatchProvinces: (provinces) =>
          set((props) => ({
            ...props,
            data: { ...props.data, provinces },
          })),
        dispatchExpertises: (expertises) =>
          set((props) => ({
            ...props,
            data: { ...props.data, expertises },
          })),
      }),
      {
        name: AppStoreKey,
        storage: createJSONStorage(() => sessionStorage),
      }
    )
  );
