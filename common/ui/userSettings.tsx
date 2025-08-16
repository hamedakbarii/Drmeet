"use client";

import { useAppCookieStore } from "../providers/cookieStoreProvider";

import { DoctorSettings } from "./doctorSettings";
import { PatientSettings } from "./patientSettings";

import { User } from "@/constants/enums/user";

interface UserSettingsProps {
  onClose: () => void;
}

export const UserSettings = ({ onClose }: UserSettingsProps) => {
  const userType = useAppCookieStore((s) => s.userType);

  if (!userType) return null;

  switch (userType) {
    case User.Doctor:
      return <DoctorSettings onClose={onClose} />;
    case User.Patient:
      return <PatientSettings onClose={onClose} />;
  }
};
