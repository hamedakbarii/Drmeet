"use client";

import { createContext, useContext, useState } from "react";

import { getDoctorBlogs, getCenterBlogs } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { ICtxValue } from "./interface";
import { IGetDoctorBlogsResponse } from "@/common/services/models/IGetDoctorBlogsResponse";
import { User } from "@/constants/enums/user";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

const BlogsCtx = createContext<ICtxValue | null>(null);

const BlogsProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const [isLoading, setIsLoading] = useState(false);
  const [doctorBlogsList, setDoctorBlogsList] =
    useState<IGetDoctorBlogsResponse | null>(null);
  const [selectedDoctorBlog, setSelectedDoctorBlog] = useState<
    IGetDoctorBlogsResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);

  const getBlogsByDoctor = async () => {
    try {
      if (!userInfo || !userInfo.userRoles.includes(User.Doctor))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Doctor.)"
        );

      setIsLoading(true);
      setSelectedDoctorBlog(null);

      const data = await getDoctorBlogs({
        DoctorId: userInfo.user.personalInfo.userId,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setDoctorBlogsList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getBlogsByCenter = async () => {
    try {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      const { centerId } = workPlace;

      setIsLoading(true);
      setSelectedDoctorBlog(null);

      const data = await getCenterBlogs({
        CenterId: centerId,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setDoctorBlogsList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getBlogs = async () => {
    if (!workPlace || !workPlace.userType) return;

    const { userType } = workPlace;

    switch (userType) {
      case User.Center:
        return await getBlogsByCenter();
      case User.Doctor:
        return await getBlogsByDoctor();
    }
  };

  const value: ICtxValue = {
    states: {
      isLoading,
      pageNumber,
      doctorBlogsList,
      selectedDoctorBlog,
    },
    actions: {
      setPageNumber,
      setSelectedDoctorBlog,
    },
    handlers: {
      getBlogs,
    },
  };

  return <BlogsCtx value={value}> {children}</BlogsCtx>;
};

const useBlogsCtx = () => useContext(BlogsCtx)!;

export { BlogsProvider, useBlogsCtx };
