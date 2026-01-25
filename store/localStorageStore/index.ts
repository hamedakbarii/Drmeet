"use client";

import { AxiosRequestConfig } from "axios";
import { createStore } from "zustand/vanilla";
import { persist, createJSONStorage } from "zustand/middleware";

import { getAppSettings } from "@/common/services";
import { getCenterSettings } from "@/modules/dashboard/services";

import { AppStoreKey } from "@/constants/keys";
import { IAppLocalStorageStoreState } from "./models/IAppLocalStorageStoreState";
import { IAppLocalStorageStoreActions } from "./models/IAppLocalStorageStoreActions";
import { IAppSetting } from "./models/IAppSetting";

export type IAppLocalStorageStore = IAppLocalStorageStoreState &
  IAppLocalStorageStoreActions;

const defaultInitState: IAppLocalStorageStoreState = {
  userInfo: null,
  appSetting: null,
  centerSettings: null,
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

        dispatchCenterSettings: (centerSettings) =>
          set((state) => ({ ...state, centerSettings })),

        revalidateCenterSettings: async (centerId) => {
          const data = await getCenterSettings({
            CenterId: centerId,
          });

          set((state) => ({
            ...state,
            centerSettings: data,
          }));
        },
        revalidateAppSettings: async (config?: AxiosRequestConfig<any>) => {
          const data = await getAppSettings(config);

          if (!data) return;

          const uploadSettingsArray = data.fileUploadSetting.map((item) => [
            item.type,
            item,
          ]);
          const fileUploadSetting: IAppSetting["fileUploadSetting"] =
            Object.fromEntries(uploadSettingsArray);

          const appSetting: IAppSetting = { ...data, fileUploadSetting };
          set((state) => ({
            ...state,
            appSetting,
          }));
        },
      }),

      {
        name: AppStoreKey,
        storage: createJSONStorage(() => localStorage),
      }
    )
  );
