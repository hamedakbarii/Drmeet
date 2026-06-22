import { getCenterBlogs } from "@/common/services";
import { BlogItem } from "./blogItem";
import { ICONS } from "@/constants/icons";
import Link from "next/link";

interface blogsProps {
  centerId: number;
}

const Blogs = async ({ centerId }: blogsProps) => {
  const centerBlogs = await getCenterBlogs({
    CenterId: centerId,
    PageNumber: 1,
    PageSize: 10,
  });

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
          مقالات
        </h2>
        <Link href={"/blogs"}>
          <ICONS.ArrowLeft className="text-gray-500 transition-all duration-300 hover:opacity-70 cursor-pointer" />
        </Link>
      </div>
      <div className="w-[70%] mx-auto grid grid-cols-4 gap-4">
        {centerBlogs?.list?.map((blog) => (
          <BlogItem key={blog.id} blog={blog} />
        ))}
      </div>
    </section>
  );
};

export default Blogs;
