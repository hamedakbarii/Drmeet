import { Metadata } from "next";
import { Suspense } from "react";

import { EditBlogView } from "@/modules/dashboard/ui/view/editBlogView";
import { EditBlogSkeleton } from "@/modules/dashboard/ui/sections/doctorBlogs/editBlogSection";

interface BlogPageProps {
  params: Promise<{
    blogId: string;
  }>;
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "مقالات - ویرایش مقاله",
  description: "پروفایل کاربر - صفحه مقالات‌ - ویرایش مقاله",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const BlogsPage = async ({ params }: BlogPageProps) => {
  const { blogId } = await params;
  return (
    <Suspense fallback={<EditBlogSkeleton />}>
      <EditBlogView blogId={blogId} />
    </Suspense>
  );
};

export default BlogsPage;
