"use client";

import { createContext, useContext, useState } from "react";

import {
  getCenterTypes,
  getCenterTypeById,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { ICtxValue } from "./interface";
import { IGetCenterTypesResponse } from "@/modules/dashboard/services/models/IGetCenterTypesResponse";
import { IGetCenterTypeByIdResponse } from "@/modules/dashboard/services/models/IGetCenterTypeByIdResponse";
import { Status } from "@/constants/enums/status";

const CenterTypesCtx = createContext<ICtxValue | null>(null);

const CenterTypesProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [centerTypeList, setCenterTypeList] =
    useState<IGetCenterTypesResponse | null>(null);
  const [centerType, setCenterType] =
    useState<IGetCenterTypeByIdResponse | null>(null);
  const [selectedCenterType, setSelectedCenterType] = useState<
    IGetCenterTypesResponse["list"][number] | null
  >(null);
  const [status, setStatus] = useState<Status>(Status.Active);
  const [title, setTitle] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const getCenterTypeList = async (reset?: boolean) => {
    try {
      if (!userInfo || !userInfo.userRoles.some((r) => [User.Admin, User.Center].includes(r)))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin.)"
        );

      setIsLoading(true);
      setCenterType(null);
      if (reset) {
        setTitle("");
        setStatus(Status.Active);
      }

      const data = await getCenterTypes({
        Title: reset ? undefined : !!title ? title : undefined,
        Status: reset ? true : !!status,
        PageNumber: pageNumber,
        PageSize: 15,
      });
      if (!data) return;

      setCenterTypeList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCenterType = async () => {
    try {
      if (!userInfo || userInfo.userRoles.some((r) => [User.Admin, User.Center].includes(r)))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin.)"
        );

      if (!selectedCenterType)
        return console.error("Center ServiceId is not passed!");

      setIsLoading(true);

      const data = await getCenterTypeById(selectedCenterType.id);
      if (!data) return;

      setCenterType(data);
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
      centerTypeList,
      centerType,
      selectedCenterType,
      status,
      title,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setCenterType,
      setSelectedCenterType,
      setStatus,
      setTitle,
    },
    handlers: {
      getCenterTypeList,
      getCenterType,
    },
  };

  return <CenterTypesCtx value={value}> {children}</CenterTypesCtx>;
};

const useCenterTypesCtx = () => useContext(CenterTypesCtx)!;

export { CenterTypesProvider, useCenterTypesCtx };
