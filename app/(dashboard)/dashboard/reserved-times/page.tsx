import { Metadata } from "next";

import { ReservedTimesView } from "@/modules/dashboard/ui/view/reservedTimesView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "پروفایل - رزروهای من",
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
  return <ReservedTimesView />;
};

export default ReservedTimesPage;
