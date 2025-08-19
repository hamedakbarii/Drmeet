import { Metadata } from "next";

import { CenterRegisterSection } from "@/modules/auth/ui/sections/centerRegisterSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکترمیت - ثبت نام مراکز",
  description: "ثبت نام مراکز",
  applicationName: "drMeet",
  openGraph: {
    title: "دکترمیت - ثبت نام مراکز",
    images: ["/images/logo.png"],
  },
  twitter: {
    title: "دکترمیت - ثبت نام مراکز",
    images: ["/images/logo.png"],
  },
};

const CenterRegisterPage = () => {
  return <CenterRegisterSection />;
};

export default CenterRegisterPage;
