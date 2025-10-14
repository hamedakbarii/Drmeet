"use client";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { AddTariffByCenter } from "./addTariffByCenter";
import { AddTariffByDoctor } from "./addTariffByDoctor";

import { User } from "@/constants/enums/user";

interface AddTariffProps {
  onClose: () => void;
}

export const AddTariff = ({ onClose }: AddTariffProps) => {
  const userType = useAppCookieStore((s) => s.userType);

  if (!userType) return null;

  switch (userType) {
    case User.Center:
      return <AddTariffByCenter onClose={onClose} />;
    case User.Doctor:
      return <AddTariffByDoctor onClose={onClose} />;
  }
};
