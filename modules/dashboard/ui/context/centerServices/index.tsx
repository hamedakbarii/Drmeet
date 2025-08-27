"use client";

import { createContext, useContext, useState } from "react";

import { getAvailableServices } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { ICtxValue } from "./interface";
import { IGetAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetAvailableServicesResponse";
import { IGetAvailableServiceByIdResponse } from "@/modules/dashboard/services/models/IGetAvailableServiceByIdResponse";

const CenterServicesCtx = createContext<ICtxValue | null>(null);

const CenterServicesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [availableServicesList, setAvailableServicesList] =
    useState<IGetAvailableServicesResponse | null>(null);
  const [selectedAvailableService, setSelectedAvailableService] = useState<
    IGetAvailableServicesResponse["list"][number] | null
  >(null);
  const [title, setTitle] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const getServices = async (reset?: boolean) => {
    try {
      if (!userInfo || ![User.Admin, User.Center].includes(userInfo.userType))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      setIsLoading(true);
      setSelectedAvailableService(null);

      const data = await getAvailableServices({
        Title: reset ? undefined : !!title ? title : undefined,
        Status: true,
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

  const value: ICtxValue = {
    states: {
      isLoading,
      pageNumber,
      availableServicesList,
      selectedAvailableService,
      title,
      selectedServices,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setSelectedAvailableService,
      setTitle,
      setSelectedServices,
    },
    handlers: {
      getServices,
    },
  };

  return <CenterServicesCtx value={value}> {children}</CenterServicesCtx>;
};

const useCenterServicesCtx = () => useContext(CenterServicesCtx)!;

export { CenterServicesProvider, useCenterServicesCtx };
