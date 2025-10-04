"use client";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { AddInsuranceByAdmin } from "./addInsuranceByAdmin";
import { AddInsuranceByCenter } from "./addInsuranceByCenter";

interface AddInsuranceProps {
  onClose: () => void;
}

export const AddInsurance = ({ onClose }: AddInsuranceProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  switch (userInfo?.userType) {
    case User.Admin:
      return <AddInsuranceByAdmin onClose={onClose} />;

    case User.Center:
      return <AddInsuranceByCenter onClose={onClose} />;

    default:
      return null;
  }
};
