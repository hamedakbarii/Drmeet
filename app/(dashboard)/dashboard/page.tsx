import { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { getUserRole } from "@/app/_actions/getUserRole";

import { PatientDashboardView } from "@/modules/dashboard/ui/view/patientDashboardView";
import { DoctorDashboardView } from "@/modules/dashboard/ui/view/doctorDashboardView";

import { User } from "@/constants/enums/user";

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

const ProfilePage = async () => {
  const userType = await getUserRole();

  if (!userType) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }

  switch (userType) {
    case User.Doctor:
      return <DoctorDashboardView />;
    case User.Patient:
      return <PatientDashboardView />;

    default:
      return <PatientDashboardView />;
  }
};

export default ProfilePage;
