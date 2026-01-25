"use client";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { AdminSettings } from "./adminSettings";
import { CenterSettings } from "./centerSettings";
import { DoctorSettings } from "./doctorSettings";
import { PatientSettings } from "./patientSettings";

import { User } from "@/constants/enums";

interface UserSettingsProps {
  onClose: () => void;
}

export const UserSettings = ({ onClose }: UserSettingsProps) => {
  const workPlace = useAppCookieStore((s) => s.workPlace);

  if (!workPlace || !workPlace.userType) return null;

  const { userType } = workPlace;

  switch (userType) {
    case User.Doctor:
      return <DoctorSettings onClose={onClose} />;
    case User.Patient:
      return <PatientSettings onClose={onClose} />;
    case User.Center:
      return <CenterSettings onClose={onClose} />;
    case User.Admin:
      return <AdminSettings onClose={onClose} />;
  }
};
