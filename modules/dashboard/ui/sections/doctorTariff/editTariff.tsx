"use client";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { EditTariffByCenter } from "./editTariffByCenter";
import { EditTariffByDoctor } from "./editTariffByDoctor";

import { User } from "@/constants/enums/user";

interface EditTariffProps {
  onClose: () => void;
}

export const EditTariff = ({ onClose }: EditTariffProps) => {
  const workPlace = useAppCookieStore((s) => s.workPlace);

  if (!workPlace || !workPlace.userType) return null;

  const { userType } = workPlace;

  switch (userType) {
    case User.Center:
      return <EditTariffByCenter onClose={onClose} />;
    case User.Doctor:
      return <EditTariffByDoctor onClose={onClose} />;
  }
};
