"use client";

import { createStore } from "zustand/vanilla";
import { persist, createJSONStorage, StateStorage } from "zustand/middleware";
import { getCookie, setCookie, removeCookie } from "typescript-cookie";

import { AppStoreKey } from "@/constants/queryKeys";
import { IAppCookieStoreState } from "./models/IAppCookieStoreState";
import { IAppCookieStoreActions } from "./models/IAppCookieStoreActions";

export type IAppCookieStore = IAppCookieStoreState & IAppCookieStoreActions;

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

const defaultInitState: IAppCookieStoreState = {
  token: null,
  workPlace: null,
};

export const initAppStore = (): IAppCookieStoreState => {
  return defaultInitState;
};

export const createAppCookieStore = (
  initState: IAppCookieStoreState = defaultInitState
) =>
  createStore<IAppCookieStore>()(
    persist(
      (set) => ({
        ...initState,
        dispatchToken: (token) => set((state) => ({ ...state, token })),
        dispatchWorkPlace: (workPlace) =>
          set((state) => ({ ...state, workPlace })),
      }),
      {
        name: AppStoreKey,
        storage: createJSONStorage(() => cookiesStorage),
      }
    )
  );
