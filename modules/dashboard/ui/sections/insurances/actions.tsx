import { getUserType } from "@/app/_actions/getUserType";

import { CenterActions } from "./center/centerActions";
import { AdminActions } from "./admin/adminActions";

import { User } from "@/constants/enums/user";

export const Actions = async () => {
  const userType = await getUserType();

  switch (userType) {
    case User.Admin:
      return <AdminActions />;

    case User.Center:
      return <CenterActions />;

    default:
      return null;
  }
};
