"use client";

import { createContext, useContext, useState } from "react";

import { getDoctorBlogs } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { ICtxValue } from "./interface";
import { IGetDoctorBlogsResponse } from "@/common/services/models/IGetDoctorBlogsResponse";
import { User } from "@/constants/enums/user";

const DoctorBlogsCtx = createContext<ICtxValue | null>(null);

const DoctorBlogsProvider = ({ children }: { children: React.ReactNode }) => {
  const user = useAppLocalStorageStore((s) => s.user);
  const userType = useAppCookieStore((s) => s.userType);

  const [isLoading, setIsLoading] = useState(false);
  const [doctorBlogsList, setDoctorBlogsList] =
    useState<IGetDoctorBlogsResponse | null>(null);
  const [selectedDoctorBlog, setSelectedDoctorBlog] = useState<
    IGetDoctorBlogsResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);

  const getBlogs = async () => {
    try {
      if (!user || userType !== User.Doctor)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Doctor.)"
        );

      setIsLoading(true);
      setSelectedDoctorBlog(null);

      const data = await getDoctorBlogs({
        DoctorId: user.personalInfo?.id,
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

  return <DoctorBlogsCtx value={value}> {children}</DoctorBlogsCtx>;
};

const useDoctorBlogsCtx = () => useContext(DoctorBlogsCtx)!;

export { DoctorBlogsProvider, useDoctorBlogsCtx };
