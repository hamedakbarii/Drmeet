"use server";

import { cookies } from "next/headers";
import { AppStoreKey } from "@/constants/queryKeys";
import { IAppCookieStoreState } from "@/store/cookieStore/models/IAppCookieStoreState";

export const getUserType = async () => {
  const cookieStore = await cookies();

  const tokenStore = cookieStore.get(AppStoreKey);

  if (!tokenStore) return null;

  try {
    const store: { state: IAppCookieStoreState; version: number } = JSON.parse(
      tokenStore.value
    );

    const { workPlace } = store.state;
    if (!workPlace) return null;

    return workPlace.userType;
  } catch (e) {
    console.error("Failed to parse cookie store:", e);
    return null;
  }
};
