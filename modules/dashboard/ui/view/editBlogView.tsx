import { getBlogById } from "@/modules/blogs/services";
import { EditBlogSection } from "../sections/doctorBlogs/editBlogSection";

interface EditBlogViewProps {
  blogId: string;
}

export const EditBlogView = async ({ blogId }: EditBlogViewProps) => {
  const blog = await getBlogById(blogId);

  if (!blog)
    return (
      <div className="h-11/12 flex justify-center items-center">
        مقاله یافت نشد بعداً تلاش کنید
      </div>
    );

  return (
    <main className="h-11/12">
      <EditBlogSection blog={blog} />
    </main>
  );
};
