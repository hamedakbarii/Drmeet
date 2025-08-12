import { publicRoutes } from "@/constants/routes";

export function isPublicRoute(pathname: string) {
  return publicRoutes.some((route) => {
    if (route.endsWith("/*")) {
      const baseRoute = route.replace("/*", "");
      return pathname.startsWith(baseRoute);
    }

    return pathname === route;
  });
}
