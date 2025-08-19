import { Metadata } from "next";

import { DoctorLoginSection } from "@/modules/auth/ui/sections/doctorLoginSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکترمیت - ورود پزشکان",
  description: "ورود پزشکان",
  applicationName: "drMeet",
  openGraph: {
    title: "دکترمیت - ورود پزشکان",
    images: ["/images/logo.png"],
  },
  twitter: {
    title: "دکترمیت - ورود پزشکان",
    images: ["/images/logo.png"],
  },
};

const DoctorLoginPage = () => {
  return <DoctorLoginSection />;
};

export default DoctorLoginPage;
