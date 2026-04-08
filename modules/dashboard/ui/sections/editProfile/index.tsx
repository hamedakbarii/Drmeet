import { getUserType } from "@/app/_actions/getUserType";

import { EditCenterProfileSection } from "./center";
import { EditPatientProfileView } from "./patient";

import { User } from "@/constants/enums";
import { EditAdminProfileView } from "./admin";

export const EditProfileSection = async () => {
  const userType = await getUserType();

  switch (userType) {
    case User.Center:
      return <EditCenterProfileSection />;
    case User.Patient:
      return <EditPatientProfileView />;
      case User.Admin :
      return <EditAdminProfileView />

    default:
      return <EditAdminProfileView />;
  }
};
