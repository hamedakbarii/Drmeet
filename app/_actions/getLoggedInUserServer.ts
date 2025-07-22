"use server"

import { cookies } from "next/headers";
import { AppStoreKey } from "@/constants/queryKeys";
import { IAppStoreState } from "@/store/models/IAppStoreState";

export const getLoggedInUserServer = async () => {
  const cookieStore = await cookies();

  const tokenStore = cookieStore.get(AppStoreKey);

  if (!tokenStore) return null;

  try {
    const store: { state: IAppStoreState; version: number } = JSON.parse(
      tokenStore.value
    );
    return store.state.user?.token ?? null;
  } catch (e) {
    console.error("Failed to parse cookie store:", e);
    return null;
  }
};
