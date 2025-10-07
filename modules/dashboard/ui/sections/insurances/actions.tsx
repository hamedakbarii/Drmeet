"use client";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { CenterActions } from "./center/centerActions";
import { AdminActions } from "./admin/adminActions";


import { User } from "@/constants/enums/user";

export const Actions = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  switch (userInfo?.userType) {
    case User.Admin:
      return <AdminActions />;

    case User.Center:
      return <CenterActions />;

    default:
      return null;
  }
};
