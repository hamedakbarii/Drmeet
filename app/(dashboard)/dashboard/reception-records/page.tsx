import { Metadata } from "next";

import { ReceptionRecordsView } from "@/modules/dashboard/ui/view/receptionRecordsView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - سوابق مراجعه",
  description: "صفحه سوابق مراجعه بیمار",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const ReceptionRecordsPage = () => {
  return <ReceptionRecordsView />;
};

export default ReceptionRecordsPage;
