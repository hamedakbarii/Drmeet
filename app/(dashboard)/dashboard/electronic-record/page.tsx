import { Metadata } from "next";

import { ElectronicRecordView } from "@/modules/dashboard/ui/view/electronicRecordView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - پرونده الکترونیک",
  description: "صفحه پرونده الکترونیک",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const ElectronicRecordPage = () => {
  return <ElectronicRecordView />;
};

export default ElectronicRecordPage;
