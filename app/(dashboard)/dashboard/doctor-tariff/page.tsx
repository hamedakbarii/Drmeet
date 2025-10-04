import { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { getUserType } from "@/app/_actions/getUserType";

import { DoctorTariffView } from "@/modules/dashboard/ui/view/doctorTariffView";

import { User } from "@/constants/enums/user";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - تعرفه پزشک",
  description: "صفحه تعرفه پزشک پروفایل کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const DoctorTariffPage = async () => {
  const userType = await getUserType();

  if (!userType) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }

  if (userType !== User.Center) return <p className="flex justify-center items-center w-full h-11/12">شما به این بخش دسترسی ندارید</p>;

  return <DoctorTariffView />;
};

export default DoctorTariffPage;
