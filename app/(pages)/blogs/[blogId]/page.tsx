import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { getBlogById } from "@/modules/blogs/services";

import { DataNotFoundUI } from "@/common/ui/dataNotFoundUI";

import { BlogView } from "@/modules/blogs/ui/view/blogView";

interface BlogPageProps {
  params: Promise<{
    blogId: string;
  }>;
}

export async function generateMetadata(
  { params }: BlogPageProps,
  parent: ResolvingMetadata
): Promise<Metadata | ResolvedMetadata> {
  // read route params
  const { blogId } = await params;

  const res = await getBlogById(blogId);

  const previousImages = (await parent).openGraph?.images || [];
  const appName = (await parent).applicationName;

  if (!res || !res.data)
    return {
      title: `مقالات`,
      description: `صفحه مقالات`,
      applicationName: appName,
      openGraph: {
        images: previousImages,
      },
    };

  const { data } = res;

  return {
    title: `مقاله ${data.title}`,
    description: `صفحه مقاله ${data.title}`,
    applicationName: appName,
    openGraph: {
      title: `مقاله ${data.title}`,
      images: [
        data?.imagePath ? "data:image/png;base64," + data?.imagePath : "",
        ...previousImages,
      ],
    },
    twitter: {
      title: `مقاله ${data.title}`,
      images: [
        data?.imagePath ? "data:image/png;base64," + data?.imagePath : "",
        ...previousImages,
      ],
    },
  };
}

const BlogPage = async ({ params }: BlogPageProps) => {
  const { blogId } = await params;

  const res = await getBlogById(blogId);

  if (!res || !res.data) return <DataNotFoundUI title="مقاله یافت نشد" />;

  return <BlogView blog={res.data} />;
};

export default BlogPage;
