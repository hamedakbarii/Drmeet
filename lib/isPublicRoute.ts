import Authorization from "@/constants/routes";

function isPublicRoute(pathname: string) {
  const { publicRoutes } = new Authorization();

  return publicRoutes.some((route) => {
    if (route.endsWith("/*")) {
      const baseRoute = route.replace("/*", "");
      return pathname.startsWith(baseRoute);
    }

    return pathname === route;
  });
}

function isAuthOnlyPublicRoute(pathname: string) {
  const { authRoutes } = new Authorization();

  return authRoutes.some((route) => {
    if (route.endsWith("/*")) {
      const baseRoute = route.replace("/*", "");
      return pathname.startsWith(baseRoute);
    }

    return pathname === route;
  });
}

export { isPublicRoute, isAuthOnlyPublicRoute };
