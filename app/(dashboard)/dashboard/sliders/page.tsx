import { Metadata } from "next";

import { DoctorSlidersView } from "@/modules/dashboard/ui/view/doctorSlidersView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - بنرها",
  description: "پروفایل کاربر - صفحه بنرها",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const BlogsPage = () => {
  return <DoctorSlidersView />;
};

export default BlogsPage;
