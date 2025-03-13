import { Metadata } from "next";

import { ProfileSection } from "@/modules/dashboard/ui/sections/profileSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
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
  return <ProfileSection />;
};

export default ProfilePage;
