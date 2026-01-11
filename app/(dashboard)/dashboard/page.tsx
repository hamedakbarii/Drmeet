import { Suspense } from "react";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { getUserType } from "@/app/_actions/getUserType";

import { PatientDashboardView } from "@/modules/dashboard/ui/view/patientDashboardView";
import { DoctorDashboardView } from "@/modules/dashboard/ui/view/doctorDashboardView";
import { CenterDashboardView } from "@/modules/dashboard/ui/view/centerDashboardView";
import { AdminDashboardView } from "@/modules/dashboard/ui/view/adminDashboardView";

import { User } from "@/constants/enums/user";
import { ICONS } from "@/constants/icons";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - داشبورد",
  description: "صفحه داشبورد پروفایل کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

interface ProfilePageProps {
  searchParams: Promise<{
    name?: string;
    pageNumber?: string;
  }>;
}

const ProfilePage = async ({ searchParams }: ProfilePageProps) => {
  const { name, pageNumber } = await searchParams;
  const userType = await getUserType();

  if (!userType) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }

  switch (userType) {
    case User.Doctor:
      return <DoctorDashboardView />;
    case User.Patient:
      return (
        <Suspense
          fallback={
            <div className="h-full w-full flex items-center justify-center gap-2">
              درحال دریافت لیست پزشکان
              <ICONS.Loader className="size-5 animate-spin" />
            </div>
          }
        >
          <PatientDashboardView name={name} pageNumber={pageNumber} />
        </Suspense>
      );

    case User.Center:
      return <CenterDashboardView />;

    case User.Admin:
      return <AdminDashboardView />;

    default:
      return <PatientDashboardView />;
  }
};

export default ProfilePage;
