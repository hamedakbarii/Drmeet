import { Metadata } from "next";

import { PatientRegisterSection } from "@/modules/auth/ui/sections/patientRegisterSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکترمیت - ثبت نام",
  description: "ثبت نام",
  applicationName: "drMeet",
  openGraph: {
    title: "دکترمیت - ثبت نام",
    images: ["/images/logo.png"],
  },
  twitter: {
    title: "دکترمیت - ثبت نام",
    images: ["/images/logo.png"],
  },
};

const PatientRegisterPage = () => {
  return <PatientRegisterSection />;
};

export default PatientRegisterPage;
