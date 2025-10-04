"use client";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { AddServiceByAdmin } from "./addServiceByAdmin";
import { AddServiceByCenter } from "./addServiceByCenter";

import { User } from "@/constants/enums/user";

interface AddServiceProps {
  onClose: () => void;
}

export const AddService = ({ onClose }: AddServiceProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  switch (userInfo?.userType) {
    case User.Admin:
      return <AddServiceByAdmin onClose={onClose} />;

    case User.Center:
      return <AddServiceByCenter onClose={onClose} />;

    default:
      return null;
  }
};
