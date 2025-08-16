import { authRoutes, publicRoutes } from "@/constants/routes";

function isPublicRoute(pathname: string) {
  return publicRoutes.some((route) => {
    if (route.endsWith("/*")) {
      const baseRoute = route.replace("/*", "");
      return pathname.startsWith(baseRoute);
    }

    return pathname === route;
  });
}

function isAuthOnlyPublicRoute(pathname: string) {
  return authRoutes.some((route) => {
    if (route.endsWith("/*")) {
      const baseRoute = route.replace("/*", "");
      return pathname.startsWith(baseRoute);
    }

    return pathname === route;
  });
}

export { isPublicRoute, isAuthOnlyPublicRoute };
