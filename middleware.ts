import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import { isPrivateRoute } from "./lib/isPrivateRoute";
import { isAuthOnlyPublicRoute, isPublicRoute } from "./lib/isPublicRoute";

import { AppStoreKey } from "./constants/keys";
import { IAppCookieStoreState } from "./store/cookieStore/models/IAppCookieStoreState";
import { User } from "./constants/enums";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const referer = request.headers.get("referer");

  const storage = await cookies();
  const appStoreCookie = storage.get(AppStoreKey);

  const redirectTo = (url: string | URL) =>
    NextResponse.redirect(
      typeof url === "string" ? new URL(url, request.url) : url,
    );

  const redirectBackOrHome = () =>
    referer ? NextResponse.redirect(referer) : redirectTo("/");

  // ❌ Block Center users from receive-turn
  if (pathname.startsWith("/receive-turn")) {
    if (appStoreCookie) {
      try {
        const store = JSON.parse(appStoreCookie.value);
        const userType = store.state?.workPlace?.userType;

        if (userType === User.Center) {
          return redirectBackOrHome();
        }
      } catch {
        return redirectBackOrHome();
      }
    }
  }

  if (isPublicRoute(pathname)) return NextResponse.next();

  if (!appStoreCookie) {
    if (isAuthOnlyPublicRoute(pathname)) return NextResponse.next();
    return redirectBackOrHome();
  }

  let store: { state: IAppCookieStoreState; version: number };

  try {
    store = JSON.parse(appStoreCookie.value);
  } catch {
    return redirectBackOrHome();
  }

  const { token, workPlace } = store.state;

  const userType = workPlace?.userType;

  if (isAuthOnlyPublicRoute(pathname)) {
    if (!token) return NextResponse.next();
    return redirectBackOrHome();
  }

  if (!userType) return redirectBackOrHome();

  const hasAccess = await isPrivateRoute(userType, pathname);
  if (!hasAccess) return redirectBackOrHome();

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next(?:/static|/image)|favicon\\.ico|robots\\.txt|sitemap\\.xml|api|images|ckeditor|.*\\.(?:svg|jpg|jpeg|png|webp|gif|ico|js|css|txt|xml)).*)",
  ],
};
