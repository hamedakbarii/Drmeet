"use client";

import { createContext, useContext, useState } from "react";
import { useParams } from "next/navigation";

import { getDoctorAvailableServices } from "@/modules/dashboard/services";
import { AccessControl } from "@/lib/accessControl";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { Status, User } from "@/constants/enums";
import { ICtxValue } from "./models";
import { IGetDoctorAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetDoctorAvailableServicesResponse";

export type ItemType =
  IGetDoctorAvailableServicesResponse["service"]["list"][number];

const CenterDoctorServicesCtx = createContext<ICtxValue | null>(null);

const CenterDoctorServicesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const params = useParams<{ doctorId: string }>();

  const [servicesList, setServicesList] =
    useState<IGetDoctorAvailableServicesResponse | null>(null);
  const [selectedService, setSelectedService] = useState<ItemType | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<Status | null>(null);

  console.log({ status });

  const { isPending: isServicesLoading, onSubmit: getServices } =
    useAbortableCall(
      async (values: { reset?: boolean }, { signal }) => {
        const { hasAccess, message } = AccessControl(
          [User.Center],
          userInfo?.userRoles
        );
        if (!hasAccess) {
          console.error(message);
          return null;
        }
        if (!userInfo) return null;

        if (values.reset) {
          setTitle("");
          setStatus(null);
        }
        setSelectedService(null);

        const data = await getDoctorAvailableServices(
          {
            DoctorId: +params.doctorId,
            CenterId: userInfo.user.personalInfo.customId,
            Status: !values.reset
              ? status !== null
                ? !!status
                : undefined
              : undefined,
            Title: !values.reset ? (!!title ? title : undefined) : undefined,
            PageNumber: pageNumber,
            PageSize: 10,
          },
          {
            signal,
          }
        );
        if (!data) return;

        return data;
      },
      (data) => {
        if (!data) return;

        setServicesList(data);
      }
    );

  const value: ICtxValue = {
    states: {
      isLoading: isServicesLoading,
      servicesList,
      selectedService,
      pageNumber,
      title,
      status,
    },
    actions: {
      setSelectedService,
      setPageNumber,
      setTitle,
      setStatus,
    },
    handlers: {
      getServices,
    },
  };

  return (
    <CenterDoctorServicesCtx value={value}> {children}</CenterDoctorServicesCtx>
  );
};

const useCenterDoctorServicesCtx = () => useContext(CenterDoctorServicesCtx)!;

export { CenterDoctorServicesProvider, useCenterDoctorServicesCtx };
