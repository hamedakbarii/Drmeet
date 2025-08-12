import { Metadata } from "next";

import { PatientLoginSection } from "@/modules/auth/ui/sections/patientLoginSection";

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
  return <PatientLoginSection />;
};

export default LoginPage;
