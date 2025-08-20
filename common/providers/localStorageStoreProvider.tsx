"use client";

import {
  type ReactNode,
  createContext,
  useRef,
  useContext,
  useEffect,
} from "react";
import { useStore } from "zustand";

import {
  type IAppLocalStorageStore,
  createAppLocalStorageStore,
  initAppStore,
} from "@/store/localStorageStore";
import { getAppSettings } from "../services";
import { IAppSetting } from "@/store/localStorageStore/models/IAppSetting";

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

  const { appSetting } = storeRef.current.getState();

  const storeAppSettings = async () => {
    const data = await getAppSettings();
    if (!data) return;

    const uploadSettingsArray = data.fileUploadSetting.map((item) => [
      item.type,
      item,
    ]);
    const fileUploadSetting: IAppSetting["fileUploadSetting"] =
      Object.fromEntries(uploadSettingsArray);

    const appSetting: IAppSetting = { ...data, fileUploadSetting };

    storeRef.current?.setState({
      appSetting,
    });
  };

  useEffect(() => {
    if (!appSetting) storeAppSettings();
  }, []);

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
