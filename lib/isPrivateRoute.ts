import { User } from "@/constants/enums/user"; // Assuming User is a string enum

export function isPrivateRoute(userRole: User): boolean {
  if (!Object.values(User).includes(userRole)) return false;

  return true;
}
