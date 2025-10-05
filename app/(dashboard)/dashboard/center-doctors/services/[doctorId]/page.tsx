import { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { getUserType } from "@/app/_actions/getUserType";

import { CenterDoctorServicesView } from "@/modules/dashboard/ui/view/centerDoctorServicesView";

import { User } from "@/constants/enums/user";

interface CenterDoctorShiftPageProps {
  params: Promise<{ doctorId: string }>;
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پزشکان مرکز - خدمات",
  description: "پروفایل کاربر - صفحه تعریف خدمات پزشکان مرکز",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const CenterDoctorShiftPage = async ({
  params,
}: CenterDoctorShiftPageProps) => {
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

  return <CenterDoctorServicesView />;
};

export default CenterDoctorShiftPage;
