"use client";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { AddTariffByCenter } from "./addTariffByCenter";
import { AddTariffByDoctor } from "./addTariffByDoctor";

import { User } from "@/constants/enums/user";

interface AddTariffProps {
  onClose: () => void;
}

export const AddTariff = ({ onClose }: AddTariffProps) => {
  const workPlace = useAppCookieStore((s) => s.workPlace);

  if (!workPlace || !workPlace.userType) return null;

  const { userType } = workPlace;

  switch (userType) {
    case User.Center:
      return <AddTariffByCenter onClose={onClose} />;
    case User.Doctor:
      return <AddTariffByDoctor onClose={onClose} />;
  }
};
