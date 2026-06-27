// modules/centers/ui/sections/center/blogs.tsx
"use client"; // ✅ اضافه کردن

import { useState, useEffect } from "react";
import { getCenterBlogs } from "@/common/services";
import { BlogItem } from "./blogItem";
import { ICONS } from "@/constants/icons";
import Link from "next/link";

interface blogsProps {
  centerId: number;
}

const Blogs = ({ centerId }: blogsProps) => {
  const [centerBlogs, setCenterBlogs] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await getCenterBlogs({
          CenterId: centerId,
          PageNumber: 1,
          PageSize: 10,
        });
        setCenterBlogs(data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [centerId]);

  if (loading) {
    return (
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            مقالات
          </h2>
        </div>
        <div className="w-[70%] mx-auto flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </section>
    );
  }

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
      <div className="w-full grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 place-items-center">
        {centerBlogs?.list?.map((blog: any) => (
          <BlogItem key={blog.id} blog={blog} />
        ))}
      </div>
    </section>
  );
};

export default Blogs;
