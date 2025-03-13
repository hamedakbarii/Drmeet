import { Metadata } from "next";

import { RegisterSection } from "@/modules/auth/sections/registerSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "دکتر میت - ثبت نام",
  description: "ثبت نام",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const RegisterPage = () => {
  return <RegisterSection />;
};

export default RegisterPage;
