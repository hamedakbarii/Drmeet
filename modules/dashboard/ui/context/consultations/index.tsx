"use client";

import { createContext, useContext, useState } from "react";

import {
  getDoctorConsulationById,
  getDoctorConsulations,
} from "@/modules/dashboard/services";

import { ICtxValue } from "./interface";
import { IGetDoctorConsultationsResponse } from "@/modules/dashboard/services/models/IGetDoctorConsultationsResponse";
import { IGetDoctorConsultationsByIdResponse } from "@/modules/dashboard/services/models/IGetDoctorConsultationsByIdResponse";

const ConsultationsCtx = createContext<ICtxValue | null>(null);

const ConsultationsProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [consultationsList, setConsultationsList] =
    useState<IGetDoctorConsultationsResponse | null>(null);
  const [consultation, setConsultation] =
    useState<IGetDoctorConsultationsByIdResponse | null>(null);
  const [selectedConsultation, setSelectedConsulation] = useState<
    IGetDoctorConsultationsResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [doctorId, setDoctorId] = useState<number | null>(null);

  const getConsultationList = async (reset?: boolean) => {
    try {
      setIsLoading(true);

      if (reset) {
        setDoctorId(null);
        setSelectedConsulation(null);
        setConsultation(null);
      }

      const data = await getDoctorConsulations({
        DoctorId: reset ? undefined : doctorId ?? undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setConsultationsList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_CONSULATION_LIST", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getConsultationById = async (id: number) => {
    try {
      setIsLoading(true);

      const data = await getDoctorConsulationById(id);
      if (!data) return;

      setConsultation(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_CONSULATION_LIST", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: {
      isLoading,
      doctorId,
      consultationsList,
      consultation,
      selectedConsultation,
      pageNumber,
    },
    actions: {
      setSelectedConsulation,
      setPageNumber,
      setDoctorId,
      setConsultation,
    },
    handlers: {
      getConsultationList,
      getConsultationById,
    },
  };

  return <ConsultationsCtx value={value}> {children}</ConsultationsCtx>;
};

const useConsultationsCtx = () => useContext(ConsultationsCtx)!;

export { ConsultationsProvider, useConsultationsCtx };
