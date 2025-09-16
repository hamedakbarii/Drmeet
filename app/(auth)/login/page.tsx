import { Metadata } from "next";

import { LoginSection } from "@/modules/auth/ui/sections/loginSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکترمیت - ورود",
  description: "ورود",
  applicationName: "drMeet",
  openGraph: {
    title: "دکترمیت - ورود",
    images: ["/images/logo.png"],
  },
  twitter: {
    title: "دکترمیت - ورود",
    images: ["/images/logo.png"],
  },
};

const LoginPage = () => {
  return <LoginSection />;
};

export default LoginPage;
