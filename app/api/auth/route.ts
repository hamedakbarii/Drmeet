import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { AppStoreKey } from "@/constants/queryKeys";
import { IAppStoreState } from "@/store/models/IAppStoreState";

export async function GET() {
  const cookie = await cookies();

  const tokenStore = cookie.get(AppStoreKey);

  if (!tokenStore)
    return new NextResponse("App Store not found", { status: 404 });

  const store: { state: IAppStoreState; version: number } | undefined =
    JSON.parse(tokenStore.value);

  if (!store)
    return new NextResponse(`${AppStoreKey} is currently empty.`, {
      status: 200,
    });

  const {
    state: { user },
  } = store;

  if (!user) return new NextResponse("UnAuthorized", { status: 401 });

  return NextResponse.json(user.token);
}
