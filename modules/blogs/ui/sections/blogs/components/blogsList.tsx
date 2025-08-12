"use client";

import { useEffect, useState } from "react";

import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";
import { wait } from "@/lib/wait";
import { getBlogs } from "../../../../services";

import { IPaginationUI, IPagiationUISkeleton } from "@/common/ui/IPaginationUI";

import { BlogItem, BlogItemSkeleton } from "./blogItem";
import { blogsList } from "@/constants/fakeData";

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

      await wait(1000);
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
    allSearchParams?.pageNumber,
    allSearchParams?.pageSize,
  ]);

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

  return (
    <div className="relative">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">
        {blogsList.list.map((item) => (
          <BlogItem key={item.id} blog={item} />
        ))}
      </div>
      <IPaginationUI pagination={blogsList.pagination} />
    </div>
  );
};
