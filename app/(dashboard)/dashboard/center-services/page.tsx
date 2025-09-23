import { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { getUserType } from "@/app/_actions/getUserType";

import { CenterServicesView } from "@/modules/dashboard/ui/view/centerServicesView";

import { User } from "@/constants/enums/user";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - خدمات مرکز",
  description: "صفحه خدمات مرکز پروفایل کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const AvailableServicesPage = async () => {
  const userType = await getUserType();

  if (!userType) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }

  if (userType !== User.Center) return <p className="شما به این بخش دسترسی ندارید">شما به این بخش دسترسی ندارید</p>;

  return <CenterServicesView />;
};

export default AvailableServicesPage;
