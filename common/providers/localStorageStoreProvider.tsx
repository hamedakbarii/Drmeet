"use client";

import { type ReactNode, createContext, useRef, useContext } from "react";
import { useStore } from "zustand";

import {
  type IAppLocalStorageStore,
  createAppLocalStorageStore,
  initAppStore,
} from "@/store/localStorageStore";

export type AppLocalStorageStoreApi = ReturnType<
  typeof createAppLocalStorageStore
>;

export const AppLocalStorageStoreContext = createContext<
  AppLocalStorageStoreApi | undefined
>(undefined);

export interface AppLocalStorageStoreProviderProps {
  children: ReactNode;
}

export const AppLocalStorageStoreProvider = ({
  children,
}: AppLocalStorageStoreProviderProps) => {
  const storeRef = useRef<AppLocalStorageStoreApi | null>(null);

  if (storeRef.current === null) {
    storeRef.current = createAppLocalStorageStore(initAppStore());
  }

  return (
    <AppLocalStorageStoreContext.Provider value={storeRef.current}>
      {children}
    </AppLocalStorageStoreContext.Provider>
  );
};

export const useAppLocalStorageStore = <T,>(
  selector: (store: IAppLocalStorageStore) => T
): T => {
  const appLocalStorageStoreContext = useContext(AppLocalStorageStoreContext);

  if (!appLocalStorageStoreContext) {
    throw new Error(
      `useCounterStore must be used within AppLocalStorageStoreProvider`
    );
  }

  return useStore(appLocalStorageStoreContext, selector);
};
