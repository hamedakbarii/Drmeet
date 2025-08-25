"use client";

import { createContext, useContext, useState } from "react";

import { getDoctorBlogs } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { ICtxValue } from "./interface";
import { IGetDoctorBlogsResponse } from "@/common/services/models/IGetDoctorBlogsResponse";
import { User } from "@/constants/enums/user";
import {
  getCenterServiceById,
  getCenterServices,
} from "@/modules/dashboard/services";
import { IGetCenterServicesResponse } from "@/modules/dashboard/services/models/IGetCenterServicesResponse";
import { IGetCenterServiceByIdResponse } from "@/modules/dashboard/services/models/IGetCenterServiceByIdResponse";

const CenterServicesCtx = createContext<ICtxValue | null>(null);

const CenterServicesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const user = useAppLocalStorageStore((s) => s.user);
  const userType = useAppCookieStore((s) => s.userType);

  const [isLoading, setIsLoading] = useState(false);
  const [centerServicesList, setCenterServicesList] =
    useState<IGetCenterServicesResponse | null>(null);
  const [centerService, setCenterService] =
    useState<IGetCenterServiceByIdResponse | null>(null);
  const [selectedCenterService, setSelectedCenterService] = useState<
    IGetCenterServicesResponse["list"][number] | null
  >(null);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);

  const getServices = async () => {
    try {
      if (!user || userType !== User.Center)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      setIsLoading(true);
      setSelectedCenterService(null);

      const data = await getCenterServices({
        Title: title,
        Status: status,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setCenterServicesList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getServiceById = async () => {
    try {
      if (!user || userType !== User.Center)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      if (!selectedCenterService)
        return console.error("Center ServiceId is not passed!");

      setIsLoading(true);

      const data = await getCenterServiceById(selectedCenterService.id);
      if (!data) return;

      setCenterService(data);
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
      centerServicesList,
      centerService,
      selectedCenterService,
      title,
      status,
    },
    actions: {
      setPageNumber,
      setSelectedCenterService,
      setCenterService,
      setTitle,
      setStatus,
    },
    handlers: {
      getServices,
      getServiceById,
    },
  };

  return <CenterServicesCtx value={value}> {children}</CenterServicesCtx>;
};

const useCenterServicesCtx = () => useContext(CenterServicesCtx)!;

export { CenterServicesProvider, useCenterServicesCtx };
