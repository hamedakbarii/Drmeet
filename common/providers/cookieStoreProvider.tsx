"use client";

import { type ReactNode, createContext, useRef, useContext } from "react";
import { useStore } from "zustand";

import { type IAppCookieStore, createAppCookieStore, initAppStore } from "@/store/cookieStore";

export type AppCookieStoreApi = ReturnType<typeof createAppCookieStore>;

export const AppCookieStoreContext = createContext<AppCookieStoreApi | undefined>(
  undefined
);

export interface AppCookieStoreProviderProps {
  children: ReactNode;
}

export const AppCookieStoreProvider = ({ children }: AppCookieStoreProviderProps) => {
  const storeRef = useRef<AppCookieStoreApi | null>(null);
  if (storeRef.current === null) {
    storeRef.current = createAppCookieStore(initAppStore());
  }

  return (
    <AppCookieStoreContext.Provider value={storeRef.current}>
      {children}
    </AppCookieStoreContext.Provider>
  );
};

export const useAppCookieStore = <T,>(selector: (store: IAppCookieStore) => T): T => {
  const appCookieStoreContext = useContext(AppCookieStoreContext);

  if (!appCookieStoreContext) {
    throw new Error(`useCounterStore must be used within AppCookieStoreProvider`);
  }

  return useStore(appCookieStoreContext, selector);
};
