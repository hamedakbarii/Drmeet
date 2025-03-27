import { Metadata } from "next";

import { ConsultationView } from "@/modules/dashboard/ui/view/consultationView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "پروفایل - داشبورد",
  description: "صفحه داشبورد پروفایل کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};


const ConsultaionsPage = () => {
  return <ConsultationView />
};

export default ConsultaionsPage;
