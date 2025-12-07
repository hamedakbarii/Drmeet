"use client";

import { createContext, useContext, useState } from "react";

import {
  getCenterTypes,
  getCenterTypeById,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { ICtxValue } from "./models";
import { IGetCenterActivityTypesResponse } from "@/modules/dashboard/services/models/IGetCenterActivityTypesResponse";
import { IGetCenterActivityTypeByIdResponse } from "@/modules/dashboard/services/models/IGetCenterActivityTypeByIdResponse";
import { Status } from "@/constants/enums/status";
import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";

const CenterTypesCtx = createContext<ICtxValue | null>(null);

const CenterTypesProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [centerActivityTypeList, setCenterActivityTypeList] =
    useState<IGetCenterActivityTypesResponse | null>(null);
  const [centerActivityType, setCenterActivityType] =
    useState<IGetCenterActivityTypeByIdResponse | null>(null);
  const [selectedCenterActivityType, setSelectedCenterActivityType] = useState<
    IGetCenterActivityTypesResponse["list"][number] | null
  >(null);
  const [status, setStatus] = useState<Status>(Status.Active);
  const [centerType, setCenterType] = useState<CenterOwnershipTypes>(
    CenterOwnershipTypes.All
  );
  const [title, setTitle] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const getCenterAcitivyTypeList = async (reset?: boolean) => {
    try {
      if (!userInfo || !userInfo.userRoles.includes(User.Admin))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin.)"
        );

      setIsLoading(true);
      setCenterActivityType(null);
      if (reset) {
        setTitle("");
        setStatus(Status.Active);
        setCenterType(CenterOwnershipTypes.All);
      }

      const data = await getCenterTypes({
        Title: reset ? undefined : !!title ? title : undefined,
        Status: reset ? true : !!status,
        CenterType:
          centerType === CenterOwnershipTypes.All ? undefined : centerType,
        PageNumber: pageNumber,
        PageSize: 20,
      });
      if (!data) return;

      setCenterActivityTypeList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCenterActivityType = async () => {
    try {
      if (!userInfo || !userInfo.userRoles.includes(User.Admin))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin.)"
        );

      if (!selectedCenterActivityType)
        return console.error("Center ServiceId is not passed!");

      setIsLoading(true);

      const data = await getCenterTypeById(selectedCenterActivityType.id);
      if (!data) return;

      setCenterActivityType(data);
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
      centerActivityTypeList,
      centerActivityType,
      selectedCenterActivityType,
      status,
      title,
      centerType,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setCenterActivityType,
      setSelectedCenterActivityType,
      setStatus,
      setTitle,
      setCenterType,
    },
    handlers: {
      getCenterAcitivyTypeList,
      getCenterActivityType,
    },
  };

  return <CenterTypesCtx value={value}> {children}</CenterTypesCtx>;
};

const useCenterTypesCtx = () => useContext(CenterTypesCtx)!;

export { CenterTypesProvider, useCenterTypesCtx };
