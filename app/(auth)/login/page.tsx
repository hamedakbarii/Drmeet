import { Metadata } from "next";

import { LoginSection } from "@/modules/auth/sections/loginSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "دکتر میت - ورود",
  description: "ورود",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const LoginPage = () => {
  return <LoginSection />;
};

export default LoginPage;
