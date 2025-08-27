"use client";

import { createStore } from "zustand/vanilla";
import { persist, createJSONStorage } from "zustand/middleware";

import { AppStoreKey } from "@/constants/queryKeys";
import { IAppLocalStorageStoreState } from "./models/IAppLocalStorageStoreState";
import { IAppLocalStorageStoreActions } from "./models/IAppLocalStorageStoreActions";

export type IAppLocalStorageStore = IAppLocalStorageStoreState &
  IAppLocalStorageStoreActions;

const defaultInitState: IAppLocalStorageStoreState = {
  userInfo: null,
  appSetting: null,
  data: {
    centers: null,
    expertises: null,
    provinces: null,
  },
};

export const initAppStore = (): IAppLocalStorageStoreState => {
  return defaultInitState;
};

export const createAppLocalStorageStore = (
  initState: IAppLocalStorageStoreState = defaultInitState
) =>
  createStore<IAppLocalStorageStore>()(
    persist(
      (set) => ({
        ...initState,
        dispatchProvinces: (provinces) =>
          set((state) => ({
            ...state,
            data: { ...state.data, provinces },
          })),
        dispatchExpertises: (expertises) =>
          set((state) => ({
            ...state,
            data: { ...state.data, expertises },
          })),
        dispatchCenters: (centers) =>
          set((state) => ({
            ...state,
            data: { ...state.data, centers },
          })),
        dispatchUserInfo: (userInfo) =>
          set((state) => ({ ...state, userInfo })),
      }),

      {
        name: AppStoreKey,
        storage: createJSONStorage(() => localStorage),
      }
    )
  );
