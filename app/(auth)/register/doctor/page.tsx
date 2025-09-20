import { Metadata } from "next";

import { DoctorRegisterSection } from "@/modules/auth/ui/sections/doctorRegisterSection";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکترمیت - ثبت نام پزشکان",
  description:
    "سامانه مشاوره آنلاین،دکتر میت،دکترمیت،نوبت دهی آنلاین،نوبت دهی الکترونیک،نوبت دهی مطب،کلینیک،درمانگاه،مطب تخصصی،دندانپزشکی ،زیبایی،تصویربرداری،مشاوره الکترونیک",
  applicationName: "drMeet",
  openGraph: {
    title: "دکترمیت - ثبت نام پزشکان",
    images: ["/images/logo.png"],
  },
  twitter: {
    title: "دکترمیت - ثبت نام پزشکان",
    images: ["/images/logo.png"],
  },
};

const DoctorRegisterPage = () => {
  return <DoctorRegisterSection />;
};

export default DoctorRegisterPage;
