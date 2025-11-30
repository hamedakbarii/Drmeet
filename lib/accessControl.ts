import { User, UserLabelEng } from "@/constants/enums/user";

type IAccessControlResponse =
  | {
      hasAccess: true;
      message: null;
    }
  | {
      hasAccess: false;
      message: string;
    };

const AccessControl = (
  expectedUserType: User[],
  userRoles?: User[]
): IAccessControlResponse => {
  if (!userRoles)
    return {
      hasAccess: false,
      message: "UnAuthorized! (You're either NOT LoggedIn).",
    };

  if (!expectedUserType.every((u) => userRoles.includes(u)))
    return {
      hasAccess: false,
      message: `UnAuthorized! (You're either NOT LoggedIn or recognized as ${expectedUserType
        .filter((u) => !userRoles.includes(u))
        .map((u) => UserLabelEng[u])
        .join("/")}.)`,
    };

  return {
    hasAccess: true,
    message: null,
  };
};

export { AccessControl };
