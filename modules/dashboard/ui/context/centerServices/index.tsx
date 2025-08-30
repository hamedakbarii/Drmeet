"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { ICtxValue } from "./interface";
import { IServiceAvailable } from "@/common/services/models/IGetUserDetailResponse";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { User } from "@/constants/enums/user";
import { IPagination } from "@/constants/types";

const CenterServicesCtx = createContext<ICtxValue | null>(null);

const pageSize = 10;

const CenterServicesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [centerServices, setCenterServices] = useState<{
    list: IServiceAvailable[];
    pagination: IPagination;
  } | null>(null);
  const [selectedCenterService, setSelectedCenterService] =
    useState<IServiceAvailable | null>(null);
    const [selectedServices,setSelectedServices] = useState<string[]>([])
  const [title, setTitle] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const centerServicesInit = () => {
    if (!userInfo || userInfo.userType !== User.Center) return;

    const { servicesAvailable } = userInfo.user;
    if (!servicesAvailable) return;

    const newList = servicesAvailable.slice(
      (pageNumber - 1) * pageSize,
      pageNumber * pageSize
    );

    const centerServices = {
      list: newList,
      pagination: {
        pageNumber,
        pageSize,
        totalCount: servicesAvailable.length,
        totalPages: Math.ceil(servicesAvailable.length / pageSize),
      },
    };

    setCenterServices(centerServices);
  };

  const onSearch = () => {
    if (!centerServices) return;

    if (!title) return centerServicesInit();

    const newList = centerServices.list.filter((item) =>
      item.name.includes(title)
    );

    const newCenterServices = {
      list: newList,
      pagination: {
        pageNumber: 1,
        pageSize,
        totalCount: centerServices.list.length,
        totalPages: Math.ceil(newList.length / pageSize),
      },
    };

    setCenterServices(newCenterServices);
  };

  useEffect(() => {
    centerServicesInit();
  }, [pageNumber]);

  const value: ICtxValue = {
    states: {
      isLoading,
      pageNumber,
      centerServices,
      selectedCenterService,
      title,
      selectedServices
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setTitle,
      setSelectedCenterService,
      setSelectedServices
    },
    handlers: {
      onSearch,
    },
  };

  return <CenterServicesCtx value={value}> {children}</CenterServicesCtx>;
};

const useCenterServicesCtx = () => useContext(CenterServicesCtx)!;

export { CenterServicesProvider, useCenterServicesCtx };
