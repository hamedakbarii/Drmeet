import { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { getUserType } from "@/app/_actions/getUserType";

import { ExpertisesView } from "@/modules/dashboard/ui/view/expertisesView";

import { User } from "@/constants/enums/user";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - تخصص",
  description: "صفحه تخصص پروفایل کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const ExpertisesPage = async () => {
  const userType = await getUserType();

  if (!userType) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }

  // TODO: UnComment the below code and remove the check for center
  // if (userType !== User.Admin) return <p>شما به این بخش دسترسی ندارید</p>;
  if (userType !== User.Center) return <p>شما به این بخش دسترسی ندارید</p>;

  return <ExpertisesView />;
};

export default ExpertisesPage;
