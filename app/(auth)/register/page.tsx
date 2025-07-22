import { Metadata } from "next";

import { RegisterSection } from "@/modules/auth/ui/sections/registerSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکتر میت - ثبت نام",
  description: "ثبت نام",
  applicationName: "drMeet",
  openGraph: {
    title: "دکتر میت - ثبت نام",
    images: ["/images/logo.png"],
  },
  twitter: {
    title: "دکتر میت - ثبت نام",
    images: ["/images/logo.png"],
  },
};

const RegisterPage = () => {
  return <RegisterSection />;
};

export default RegisterPage;
