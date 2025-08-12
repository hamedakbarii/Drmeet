import { Metadata } from "next";

import { ShiftsView } from "@/modules/dashboard/ui/view/shiftsView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - شیفت‌های من",
  description: "صفحه شیفت‌های من پروفایل کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const ShiftsPage = () => {
  return <ShiftsView />;
};

export default ShiftsPage;
