"use client";

import { createContext, useContext, useState } from "react";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import {
  getConsultationRequestById,
  getConsultationRequests,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { IGetConsultationRequestsResponse } from "@/modules/dashboard/services/models/IGetConsultationRequestsResponse";
import { ICtxValue } from "./models";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IGetConsultationRequestByIdResponse } from "@/modules/dashboard/services/models/IGetConsultationRequestByIdResponse";

const ConsultationCtx = createContext<ICtxValue | null>(null);

const ConsultationProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [consultationList, setConsultationList] =
    useState<IGetConsultationRequestsResponse | null>(null);
  const [consultation, setConsultation] =
    useState<IGetConsultationRequestByIdResponse | null>(null);
  const [selectedConsultation, setSelectedConsultation] = useState<
    IGetConsultationRequestsResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [center, setCenter] = useState<ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  > | null>(null);

  const { isPending: isConsultationListLoading, onSubmit: getConsultaionList } =
    useAbortableCall(
      async (values: { reset?: boolean }, { signal }) => {
        if (!userInfo) return null;

        if (values.reset) {
          setCenter(null);
        }

        const data = await getConsultationRequests(
          {
            PatientId: userInfo.user.personalInfo.customId,
            CenterId: !values.reset
              ? center
                ? center.value
                : undefined
              : undefined,
            PageNumber: pageNumber,
            PageSize: 10,
          },
          {
            signal,
          }
        );
        if (!data) return null;

        return data;
      },
      (data) => {
        if (!data) return;

        setConsultationList(data);
      }
    );
  const { isPending: isConsultationLoading, onSubmit: getConsultaion } =
    useAbortableCall(
      async (id: number, { signal }) => {
        if (!userInfo) return null;

        const data = await getConsultationRequestById(id, {
          signal,
        });
        if (!data) return null;

        return data;
      },
      (data) => {
        if (!data) return;

        setConsultation(data);
      }
    );

  const value: ICtxValue = {
    states: {
      isConsultationListLoading,
      isConsultationLoading,
      consultationList,
      consultation,
      selectedConsultation,
      pageNumber,
      center,
    },
    actions: {
      setConsultation,
      setSelectedConsultation,
      setPageNumber,
      setCenter,
    },
    handlers: {
      getConsultaionList,
      getConsultaion,
    },
  };

  return <ConsultationCtx value={value}>{children}</ConsultationCtx>;
};

const useConsultationCtx = () => {
  const ctx = useContext(ConsultationCtx);
  if (!ctx)
    throw new Error(
      `useConsultationCtx must be used within ConsultationProvider`
    );

  return ctx;
};

export { ConsultationProvider, useConsultationCtx };
