import { Metadata } from "next";

import { AddBlogView } from "@/modules/dashboard/ui/view/addBlogView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "مقالات - افزودن مقاله",
  description: "پروفایل کاربر - صفحه مقالات‌ - افزودن مقاله",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const BlogsPage = () => {
  return <AddBlogView />;
};

export default BlogsPage;
