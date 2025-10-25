"use client";

import { createContext, useContext, useState } from "react";
import { useParams } from "next/navigation";

import { getDoctorAvailableServices } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { ICtxValue } from "./interface";
import { IGetDoctorAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetDoctorAvailableServicesResponse";
import { Status } from "@/constants/enums/status";

type IGetCenterAvailableService =
  IGetDoctorAvailableServicesResponse["service"];

const CenterDoctorServicesCtx = createContext<ICtxValue | null>(null);

const CenterDoctorServicesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const params = useParams<{ doctorId: string }>();

  const [isLoading, setIsLoading] = useState(false);
  const [centerDoctorServicesList, setCenterDoctorServicesList] =
    useState<IGetCenterAvailableService | null>(null);
  const [title, setTitle] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [selectedService, setSelectedService] = useState<
    IGetCenterAvailableService["list"][number] | null
  >(null);
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [status, setStatus] = useState<Status | null>(null);

  const getServices = async (reset?: boolean) => {
    try {
      if (!userInfo || !userInfo.userRoles.includes(User.Center))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      setIsLoading(true);
      setSelectedService(null);
      if (reset) {
        setTitle("");
      }

      const data = await getDoctorAvailableServices({
        DoctorId: +params.doctorId,
        Title: reset ? undefined : !!title ? title : undefined,
        Status: reset ? true : status !== null ? !!status : undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      const services = data.service;
      setCenterDoctorServicesList(services);
      setSelectedServices(services.list.map((s) => s.id));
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
      title,
      selectedService,
      selectedServices,
      centerDoctorServicesList,
      status,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setTitle,
      setSelectedService,
      setSelectedServices,
      setCenterDoctorServicesList,
      setStatus,
    },
    handlers: {
      getServices,
    },
  };

  return (
    <CenterDoctorServicesCtx value={value}>{children}</CenterDoctorServicesCtx>
  );
};

const useCenterDoctorServicesCtx = () => useContext(CenterDoctorServicesCtx)!;

export {
  CenterDoctorServicesProvider,
  useCenterDoctorServicesCtx,
  type IGetCenterAvailableService,
};
