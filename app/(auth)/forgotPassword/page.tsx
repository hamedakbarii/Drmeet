import { Metadata } from "next";

import { ForgotPasswordSection } from "@/modules/auth/ui/sections/forgotPasswordSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکتر میت - فراموشی رمز عبور",
  description: "فراموشی رمز عبور",
  applicationName: "drMeet",
  openGraph: {
    title: "دکتر میت - فراموشی رمز عبور",
    images: ["/images/logo.png"],
  },
  twitter: {
    title: "دکتر میت - فراموشی رمز عبور",
    images: ["/images/logo.png"],
  },
};

const ForgotPasswordPage = () => {
  return <ForgotPasswordSection />;
};

export default ForgotPasswordPage;
