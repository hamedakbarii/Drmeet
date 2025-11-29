import { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { getUserType } from "@/app/_actions/getUserType";

import { CenterCustomizationView } from "@/modules/dashboard/ui/view/centerCustomizationView";


import { User } from "@/constants/enums/user";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - شخصی سازی",
  description: "صفحه شخصی سازی پروفایل کاربر",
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
    case User.Center:
      return <CenterCustomizationView />;
    // case User.Admin:
    //   return <EditPatientProfileView />;
    default:
      return <CenterCustomizationView />;
  }
};

export default EditProfilePage;
