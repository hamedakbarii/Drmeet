"use client";

import { useEffect, useState } from "react";

import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";
import { getBlogs } from "../../../services";

import { IPagiationUISkeleton, IPaginationUI } from "@/common/ui/IPaginationUI";

import { BlogItem, BlogItemSkeleton } from "./blogItem";

import { IGetBlogsResponse } from "@/modules/blogs/services/models/IGetBlogsResponse";

export const BlogsList = () => {
  const allSearchParams = useGetAllSearchParams();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [blogs, setBlogs] = useState<IGetBlogsResponse | null>(null);

  const getBlogsData = async () => {
    try {
      setIsLoading(true);
      const res = await getBlogs({
        PageNumber: +(allSearchParams?.pageNumber || 1),
        PageSize: +(allSearchParams?.pageSize || 10),
        Title: allSearchParams?.title || "",
      });
      if (!res || !res.data) return;

      const { data } = res;

      setBlogs(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_BLOGS_LIST", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getBlogsData();
  }, [
    allSearchParams?.title,
    allSearchParams?.center,
    allSearchParams?.pageNumber,
    allSearchParams?.pageSize,
  ]);

  // useEffect(() => {
  //   console.log("--blogs:", blogs);
  // }, [blogs]);

  if (isLoading)
    return (
      <div className="relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 justify-center gap-3">
          {Array.from({ length: 10 }).map((_, index) => (
            <BlogItemSkeleton key={index} />
          ))}
        </div>
        <IPagiationUISkeleton />
      </div>
    );

  if (!blogs) return <div>مشکلی پیش آمده بعداً تلاش کنید</div>;

  if (!blogs.list.length)
    return (
      <div className="w-full py-16 text-center text-gray-500">
        مقاله‌ای برای نمایش وجود ندارد
      </div>
    );

  return (
    <div className="relative h-full grid grid-rows-[1fr_auto] p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5 gap-3">
        {blogs.list.map((item) => (
          <BlogItem key={item.id} blog={item} />
        ))}
      </div>
      <IPaginationUI pagination={blogs.pagination} />
    </div>
  );
};
