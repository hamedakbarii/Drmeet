import { getUserType } from "@/app/_actions/getUserType";

import {
  AdminCustomizationProvider,
  CenterCustomizationProvider,
} from "../../context/customization";
import { CenterCustomizationSection } from "./center";
import { AdminCustomizationSection } from "./admin";

import { User } from "@/constants/enums/user";

export const CustomizationSection = async () => {
  const userType = await getUserType();

  if (!userType) return null;

  switch (userType) {
    case User.Admin:
      return (
        <AdminCustomizationProvider>
          <AdminCustomizationSection />
        </AdminCustomizationProvider>
      );
    case User.Center:
      return (
        <CenterCustomizationProvider>
          <CenterCustomizationSection />
        </CenterCustomizationProvider>
      );
  }
};
