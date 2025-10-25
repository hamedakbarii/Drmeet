"use client";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { AddServiceByAdmin } from "./addServiceByAdmin";
import { AddServiceByCenter } from "./addServiceByCenter";

import { User } from "@/constants/enums/user";

interface AddServiceProps {
  onClose: () => void;
}

export const AddService = ({ onClose }: AddServiceProps) => {
  const workPlace = useAppCookieStore((s) => s.workPlace);

  if (!workPlace || !workPlace.userType) return null;

  const { userType } = workPlace;

  switch (userType) {
    case User.Admin:
      return <AddServiceByAdmin onClose={onClose} />;

    case User.Center:
      return <AddServiceByCenter onClose={onClose} />;

    default:
      return null;
  }
};
