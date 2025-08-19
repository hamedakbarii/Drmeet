import { User } from "@/constants/enums/user";
import { privateRoutes } from "@/constants/routes";

export function isPrivateRoute(userRole: User, pathname: string): boolean {
  if (!Object.values(User).includes(userRole)) return false;

  const routesForRole = privateRoutes[userRole] || [];
  if (routesForRole.length === 0) return false;

  return routesForRole.some((route) => {
    if (route.endsWith("/*")) {
      const baseRoute = route.slice(0, -2);
      return pathname.startsWith(baseRoute);
    }
    return pathname === route;
  });
}
