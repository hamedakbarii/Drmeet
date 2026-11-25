"use client";

import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";

import {
  deleteService as deleteServiceRequest,
  getAvailableServiceById,
  getAvailableServices,
  getCenterAvailableServices,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { User, Status } from "@/constants/enums";
import { ICtxValue } from "./models";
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
  const workPlace = useAppCookieStore((s) => s.workPlace);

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
      if (
        !workPlace ||
        !workPlace.userType ||
        !userInfo ||
        !userInfo.userRoles.some((r) => [User.Admin, User.Center].includes(r))
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin/Center.)",
        );

      const { userType } = workPlace;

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
          : userType === User.Center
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
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)",
        );

      const { centerId } = workPlace;

      setIsLoading(true);
      setSelectedAvailableService(null);
      if (reset) {
        setTitle("");
        setStatus(Status.Active);
      }

      const data = await getCenterAvailableServices({
        centerId,
        Title: reset ? undefined : !!title ? title : undefined,
        Status: reset ? true : status !== null ? !!status : undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      const services = data.user.servicesAvailable;
      console.log("services", services);

      setCenterServicesList(services);

      const xx = services.list.map((s) => s.id);
      console.log("xx", xx);

      // setSelectedServices(services.list.map((s) => s.id));
      setSelectedServices(services.list.map((s) => s.serviceId));
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getServiceById = async () => {
    try {
      if (!workPlace || !userInfo || !userInfo.userRoles.includes(User.Admin))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin.)",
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

  const deleteService = async (servicesAvailableId: number) => {
    if (
      !workPlace ||
      !workPlace.centerId ||
      !userInfo ||
      !userInfo.userRoles.includes(User.Center)
    )
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)",
      );

    try {
      setIsLoading(true);

      const res = await deleteServiceRequest({
        centerId: workPlace.centerId,
        servicesAvailableId,
      });
      if (!res) return;

      toast.success(res.message ?? "خدمت با موفقیت حذف شد.");
      await getServicesByCenter();
    } catch (error) {
      console.log("ERROR_IN_DELETING_SERVICE_IN_CONTEXT", error);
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
      deleteService,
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
