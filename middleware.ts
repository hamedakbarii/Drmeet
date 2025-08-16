import { NextRequest, NextResponse } from "next/server";

import { isPrivateRoute } from "./lib/isPrivateRoute";
import { isAuthOnlyPublicRoute, isPublicRoute } from "./lib/isPublicRoute";

import { User } from "./constants/enums/user";
import { AppStoreKey } from "./constants/queryKeys";
import { IAuthResponse } from "./modules/auth/services/models/IAuthResponse";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const referer = request.headers.get("referer");
  const appStore = request.cookies.get(AppStoreKey);

  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  if (!appStore && isAuthOnlyPublicRoute(pathname)) {
    return NextResponse.next();
  }

  if (appStore && isAuthOnlyPublicRoute(pathname)) {
    if (referer) return NextResponse.redirect(referer);

    return NextResponse.redirect(new URL("/", request.url));
  }

  if (!appStore) {
    if (referer) return NextResponse.redirect(referer);

    return NextResponse.redirect(new URL("/", request.url));
  }

  const store: {
    state: {
      token: IAuthResponse["token"] | null;
      userType: User | null;
    };
    version: number;
  } = JSON.parse(appStore.value);

  const userType = store.state.userType;

  if (!userType) {
    if (referer) return NextResponse.redirect(referer);

    return NextResponse.redirect(new URL("/", request.url));
  }

  const hasAccess = isPrivateRoute(userType);
  if (!hasAccess) {
    if (referer) return NextResponse.redirect(referer);

    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next(?:/static|/image)|favicon\\.ico|api|images|.*\\.(?:svg|jpg|jpeg|png|webp|gif|ico)).*)",
  ],
};
