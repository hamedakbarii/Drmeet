import { Metadata } from "next";

import { ForgotPasswordSection } from "@/modules/auth/sections/forgotPasswordSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "دکتر میت - فراموشی رمز عبور",
  description: "فراموشی رمز عبور",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const ForgotPasswordPage = () => {
  return <ForgotPasswordSection />;
};

export default ForgotPasswordPage;
