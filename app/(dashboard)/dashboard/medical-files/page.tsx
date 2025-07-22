import { Metadata } from "next";

import { MedicalFilesView } from "@/modules/dashboard/ui/view/medicalFilesView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - مدارک من",
  description: "صفحه رزروهای کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const ReservedTimesPage = () => {
  return <MedicalFilesView />;
};

export default ReservedTimesPage;
