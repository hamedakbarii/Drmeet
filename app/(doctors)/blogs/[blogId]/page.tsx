import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

// import { getBlogById } from "@/modules/blogs/services";

// import { DataNotFoundUI } from "@/common/ui/dataNotFoundUI";

import { BlogView } from "@/modules/blogs/ui/view/blogView";
import { blogsList } from "@/constants/fakeData";
import { IGetBlogByIdResponse } from "@/modules/blogs/services/models/IGetBlogByIdResponse";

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

  //   const res = await getBlogById(blogId);
  const blog = blogsList.list.find((b) => b.id === blogId);

  const previousImages = (await parent).openGraph?.images || [];
  const appName = (await parent).applicationName;

  if (!blog)
    return {
      title: `مقالات`,
      description: `صفحه مقالات`,
      applicationName: appName,
      openGraph: {
        images: previousImages,
      },
    };
  //   if (!res || !res.data)
  //     return {
  //       title: `مقالات`,
  //       description: `صفحه مقالات`,
  //       applicationName: appName,
  //       openGraph: {
  //         images: previousImages,
  //       },
  //     };

  //   const { data } = res;

  return {
    title: `مقاله ${blog.title}`,
    description: `صفحه مقاله ${blog.title}`,
    applicationName: appName,
    openGraph: {
      title: `مقاله ${blog.title}`,
      images: [blog.picture ?? "", ...previousImages],
    },
    twitter: {
      title: `مقاله ${blog.title}`,
      images: [blog.picture ?? "", ...previousImages],
    },
  };
  //   return {
  //     title: `مقاله ${data.title}`,
  //     description: `صفحه مقاله ${data.title}`,
  //     applicationName: appName,
  //     openGraph: {
  //       title: `مقاله ${data.title}`,
  //       images: [data.picture ?? "", ...previousImages],
  //     },
  //     twitter: {
  //       title: `مقاله ${data.title}`,
  //       images: [data.picture ?? "", ...previousImages],
  //     },
  //   };
}

const BlogPage = async ({ params }: BlogPageProps) => {
  const { blogId } = await params;

  //   const res = await getBlogById(blogId);

  //   if (!res || !res.data) return <DataNotFoundUI title="مقاله یافت نشد" />;
  const blog = blogsList.list.find((b) => b.id === blogId);
  const normalizedBlog: IGetBlogByIdResponse = {
    ...blog!,
    readTime: 10,
    comments: [
      {
        id: "1",
        author: {
          id: "1",
          fullName: "علی پروین",
          picture: "/images/noProfile.png",
        },
        comment: "این کامنت برای تست است",
        createDate: new Date(),
        likes: 4,
      },
      {
        id: "2",
        author: {
          id: "1",
          fullName: "علی پروین",
          picture: "/images/noProfile.png",
        },
        comment: "این کامنت برای تست است",
        createDate: new Date(),
        likes: 10,
      },
    ],
  };

  return <BlogView blog={normalizedBlog} />;
};

export default BlogPage;
