import { User, UserLabelEng } from "@/constants/enums";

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
  if (!userRoles || userRoles.length === 0) {
    return {
      hasAccess: false,
      message: "Unauthorized! (You're either NOT logged in).",
    };
  }

  const hasAccess = expectedUserType.some((role) => userRoles.includes(role));

  if (!hasAccess) {
    const missingRoles = expectedUserType
      .filter((role) => !userRoles.includes(role))
      .map((role) => UserLabelEng[role])
      .join("/");

    return {
      hasAccess: false,
      message: `Unauthorized! (You're not recognized as: ${missingRoles}).`,
    };
  }

  return {
    hasAccess: true,
    message: null,
  };
};

export { AccessControl };
