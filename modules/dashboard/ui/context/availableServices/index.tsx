"use client";

import { createContext, useContext, useState } from "react";

import {
  getAvailableServiceById,
  getAvailableServices,
  getCenterAvailableServices,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { Status } from "@/constants/enums/status";
import { ICtxValue } from "./interface";
import { IGetAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetAvailableServicesResponse";
import { IGetAvailableServiceByIdResponse } from "@/modules/dashboard/services/models/IGetAvailableServiceByIdResponse";
import { IGetCenterAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetCenterAvailableServicesResponse";

const AvailableServicesCtx = createContext<ICtxValue | null>(null);

type IGetCenterAvailableService =
  IGetCenterAvailableServicesResponse["user"]["servicesAvailable"];

const AvailableServicesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [availableServicesList, setAvailableServicesList] =
    useState<IGetAvailableServicesResponse | null>(null);
  const [centerServicesList, setCenterServicesList] =
    useState<IGetCenterAvailableService | null>(null);
  const [availableService, setAvailableService] =
    useState<IGetAvailableServiceByIdResponse | null>(null);
  const [selectedAvailableService, setSelectedAvailableService] = useState<
    | IGetAvailableServicesResponse["list"][number]
    | IGetCenterAvailableService["list"][number]
    | null
  >(null);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<Status | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [selectedServices, setSelectedServices] = useState<number[]>([]);

  const getServicesByAdmin = async (reset?: boolean) => {
    try {
      if (!userInfo || ![User.Admin, User.Center].includes(userInfo.userType))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin/Center.)"
        );

      setIsLoading(true);
      setSelectedAvailableService(null);
      if (reset) {
        setTitle("");
        setStatus(Status.Active);
      }

      const data = await getAvailableServices({
        Title: reset ? undefined : !!title ? title : undefined,
        Status: reset
          ? true
          : userInfo.userType === User.Center
          ? true
          : status !== null
          ? !!status
          : undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setAvailableServicesList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getServicesByCenter = async (reset?: boolean) => {
    try {
      if (!userInfo || User.Center !== userInfo.userType)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      setIsLoading(true);
      setSelectedAvailableService(null);
      if (reset) {
        setTitle("");
        setStatus(Status.Active);
      }

      const data = await getCenterAvailableServices({
        centerId:userInfo.user.id,
        Title: reset ? undefined : !!title ? title : undefined,
        Status: reset ? true : status !== null ? !!status : undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      const services = data.user.servicesAvailable;
      setCenterServicesList(services);
      setSelectedServices(services.list.map((s) => s.id));
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getServiceById = async () => {
    try {
      if (!userInfo || userInfo.userType !== User.Admin)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin.)"
        );

      if (!selectedAvailableService)
        return console.error("Center ServiceId is not passed!");

      setIsLoading(true);

      const data = await getAvailableServiceById(selectedAvailableService.id);
      if (!data) return;

      setAvailableService(data);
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
      availableServicesList,
      availableService,
      selectedAvailableService,
      title,
      status,
      selectedServices,
      centerServicesList,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setSelectedAvailableService,
      setAvailableService,
      setTitle,
      setStatus,
      setSelectedServices,
      setCenterServicesList,
    },
    handlers: {
      getServicesByAdmin,
      getServicesByCenter,
      getServiceById,
    },
  };

  return <AvailableServicesCtx value={value}> {children}</AvailableServicesCtx>;
};

const useAvailableServicesCtx = () => useContext(AvailableServicesCtx)!;

export {
  AvailableServicesProvider,
  useAvailableServicesCtx,
  type IGetCenterAvailableService,
};
