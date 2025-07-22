import { Metadata } from "next";

import { DashboardView } from "@/modules/dashboard/ui/view/dashboardView";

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

const ProfilePage = () => {
  return <DashboardView />;
};

export default ProfilePage;
