import { Metadata } from "next";

import { CenterLoginSection } from "@/modules/auth/ui/sections/centerLoginSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکترمیت - ورود مراکز",
  description: "ورود مراکز",
  applicationName: "drMeet",
  openGraph: {
    title: "دکترمیت - ورود مراکز",
    images: ["/images/logo.png"],
  },
  twitter: {
    title: "دکترمیت - ورود مراکز",
    images: ["/images/logo.png"],
  },
};

const CenterLoginPage = () => {
  return <CenterLoginSection />;
};

export default CenterLoginPage;
