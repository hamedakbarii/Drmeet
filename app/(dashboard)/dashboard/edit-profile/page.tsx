import { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { getUserType } from "@/app/_actions/getUserType";

import { EditPatientProfileView } from "@/modules/dashboard/ui/view/editPatientProfileView";
import { EditDoctorProfileView } from "@/modules/dashboard/ui/view/editDoctorProfileView";
import { EditCenterProfileView } from "@/modules/dashboard/ui/view/editCenterProfileView";

import { User } from "@/constants/enums/user";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - ویرایش",
  description: "صفحه ویرایش پروفایل کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const EditProfilePage = async () => {
  const userType = await getUserType();

  if (!userType) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }

  switch (userType) {
    case User.Doctor:
      return <EditDoctorProfileView />;
    case User.Patient:
      return <EditPatientProfileView />;
    case User.Center:
      return <EditCenterProfileView />;

    default:
      return <EditPatientProfileView />;
  }
};

export default EditProfilePage;
