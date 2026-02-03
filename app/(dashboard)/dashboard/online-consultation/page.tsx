import { Metadata } from "next";

import { ConsultationView } from "@/modules/dashboard/ui/view/consultationsView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - مشاوره",
  description: "صفحه مشاوره پروفایل کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const CustomizationPage = async () => {
  return <ConsultationView />;
};

export default CustomizationPage;
