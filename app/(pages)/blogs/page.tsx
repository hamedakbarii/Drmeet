import { Metadata } from "next";

import { BlogsView } from "@/modules/blogs/ui/view/blogsView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکترمیت - مقالات",
  description: "مقالات",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const BlogsPage = () => {
  return <BlogsView />;
};

export default BlogsPage;
