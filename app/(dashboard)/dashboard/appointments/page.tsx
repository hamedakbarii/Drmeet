import { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { getUserType } from "@/app/_actions/getUserType";

import { AppointmentsView } from "@/modules/dashboard/ui/view/appointmentsView";

import { User } from "@/constants/enums";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - رزروهای مرکز",
  description: "پروفایل کاربر صفحه رزروهای مرکز",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const AppointmentsPage = async () => {
  const userType = await getUserType();

  if (!userType) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }

  if (userType !== User.Center)
    return (
      <p className="flex justify-center items-center w-full h-11/12">
        شما به این بخش دسترسی ندارید
      </p>
    );

  return <AppointmentsView />;
};

export default AppointmentsPage;
