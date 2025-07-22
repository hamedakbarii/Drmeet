import { Metadata } from "next";

import { LoginSection } from "@/modules/auth/ui/sections/loginSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکتر میت - ورود",
  description: "ورود",
  applicationName: "drMeet",
  openGraph: {
    title: "دکتر میت - ورود",
    images: ["/images/logo.png"],
  },
  twitter: {
    title: "دکتر میت - ورود",
    images: ["/images/logo.png"],
  },
};

const LoginPage = () => {
  return <LoginSection />;
};

export default LoginPage;
