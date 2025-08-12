import { Metadata } from "next";

import { DoctorBlogsView } from "@/modules/dashboard/ui/view/doctorBlogsView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - مقالات‌ من",
  description: "پروفایل کاربر - صفحه مقالات‌ من",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const BlogsPage = () => {
  return <DoctorBlogsView />;
};

export default BlogsPage;
