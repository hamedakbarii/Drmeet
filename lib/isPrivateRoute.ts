import { User } from "@/constants/enums/user";
import Authorization from "@/constants/routes";

export async function isPrivateRoute(
  userRole: User,
  pathname: string
): Promise<boolean> {
  if (!Object.values(User).includes(userRole)) return false;

  const { generatePrivateRoutes } = new Authorization();

  const privateRoutes = await generatePrivateRoutes();

  return privateRoutes.some((route) => {
    if (route.endsWith("/*")) {
      const baseRoute = route.slice(0, -2);
      return pathname.startsWith(baseRoute);
    }
    return pathname === route;
  });
}
