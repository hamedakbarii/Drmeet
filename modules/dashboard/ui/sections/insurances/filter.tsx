import { getUserType } from "@/app/_actions/getUserType";

import { CenterFilter } from "./center/centerFilter";
import { AdminFilter } from "./admin/adminfilter";

import { User } from "@/constants/enums/user";

export const Filter = async () => {
  const userType = await getUserType();

  switch (userType) {
    case User.Admin:
      return <AdminFilter />;

    case User.Center:
      return <CenterFilter />;

    default:
      return null;
  }
};
