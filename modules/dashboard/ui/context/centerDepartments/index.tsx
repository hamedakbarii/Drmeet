"use client";

import { createContext, useContext, useState } from "react";

import { getCenterDepartments } from "@/modules/dashboard/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { ICtxValue } from "./interface";
import { IGetCenterDepartmentsResponse } from "@/modules/dashboard/services/models/IGetCenterDepartmentsResponse";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

const CenterDepartmentsCtx = createContext<ICtxValue | null>(null);

const CenterDepartmentsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const [isLoading, setIsLoading] = useState(false);
  const [departmentsList, setDepartmentsList] =
    useState<IGetCenterDepartmentsResponse | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<
    IGetCenterDepartmentsResponse["list"][number] | null
  >(null);
  const [title, setTitle] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const getCenterDepartmentsList = async (reset?: boolean) => {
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
      setSelectedDepartment(null);
      if (reset) {
        setTitle("");
      }

      const data = await getCenterDepartments({
        CenterId: centerId,
        Title: reset ? undefined : !!title ? title : undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setDepartmentsList(data);
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: {
      isLoading,
      departmentsList,
      title,
      pageNumber,
      selectedDepartment,
    },
    actions: {
      setTitle,
      setPageNumber,
      setSelectedDepartment,
    },
    handlers: { getCenterDepartmentsList },
  };

  return <CenterDepartmentsCtx value={value}>{children}</CenterDepartmentsCtx>;
};

const useCenterDepartmentsCtx = () => useContext(CenterDepartmentsCtx)!;

export { CenterDepartmentsProvider, useCenterDepartmentsCtx };
