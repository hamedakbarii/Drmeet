"use client";

import { createStore } from "zustand/vanilla";
import { persist, createJSONStorage, StateStorage } from "zustand/middleware";
import { getCookie, setCookie, removeCookie } from "typescript-cookie";

import { IAppStoreState } from "./models/IAppStoreState";
import { IAppStoreActions } from "./models/IAppStoreActions";
import { AppStoreKey } from "@/constants/queryKeys";

export type IAppStore = IAppStoreState & IAppStoreActions;

const defaultInitState: IAppStoreState = {
  user: null,
  data: {
    provinces: null,
    expertises: null,
  },
};

export const cookiesStorage: StateStorage = {
  getItem: (name: string) => {
    return getCookie(name) ?? null;
  },
  setItem: (name: string, value: string) => {
    setCookie(name, value);
  },
  removeItem: (name: string) => {
    removeCookie(name);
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
          set((state) => ({
            ...state,
            data: { ...state.data, provinces },
          })),
        dispatchExpertises: (expertises) =>
          set((state) => ({
            ...state,
            data: { ...state.data, expertises },
          })),
        dispatchUser: (user) =>
          set((state) => {
            const newState = {
              ...state,
              user,
            };

            return newState;
          }),
      }),
      {
        name: AppStoreKey,
        storage: createJSONStorage(() => cookiesStorage),
      }
    )
  );
