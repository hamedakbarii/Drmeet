"use client";

import { toPersianDigits } from "@/lib/dateTimeHelper";
import { useAppLocalStorageStore } from "../providers/localStorageStoreProvider";

export const AppVersion = () => {
  const appSetting = useAppLocalStorageStore((s) => s.appSetting);
  // TODO: Read AppVersion from appSetting
  const appVersion = process.env.NEXT_PUBLIC_APP_VERSION ?? "0.0";

  return <p>{`نسخه: ${toPersianDigits(appVersion)}`}</p>;
};
