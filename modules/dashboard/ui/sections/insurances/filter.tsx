"use client";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { CenterFilter } from "./center/centerFilter";
import { AdminFilter } from "./admin/adminfilter";

import { User } from "@/constants/enums/user";

export const Filter = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  switch (userInfo?.userType) {
    case User.Admin:
      return <AdminFilter />;

    case User.Center:
      return <CenterFilter />;

    default:
      return null;
  }
};
