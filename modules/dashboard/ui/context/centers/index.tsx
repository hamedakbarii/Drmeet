"use client";

import { createContext, useContext, useState } from "react";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getCenters } from "@/common/services";

import { IGetCenterResponse } from "@/common/services/models/IGetCenterResponse";
import { ICtxValue } from "./models";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

const CentersCtx = createContext<ICtxValue | null>(null);

const CentersProvider = ({ children }: { children: React.ReactNode }) => {
  const [centersList, setCentersList] = useState<IGetCenterResponse | null>(
    null,
  );
  const [title, setTitle] = useState("");
  const [doctor, setDoctor] = useState<ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  > | null>(null);
  const [centerType, setCenterType] = useState<ICustomAutoCompleteOptions<
    string,
    number
  > | null>(null);
  const [city, setCity] = useState<ICustomAutoCompleteOptions<
    string,
    number
  > | null>(null);
  const [province, setProvince] = useState<ICustomAutoCompleteOptions<
    string,
    number
  > | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [selectedCenter, setSelectedCenter] = useState<
    IGetCenterResponse["list"][number] | null
  >(null);

  const { isPending: isCentersLoading, onSubmit: getCentersList } =
    useAbortableCall(
      async (params: { reset?: boolean }, { signal }) => {
        if (params.reset) {
          setTitle("");
          setDoctor(null);
          setCenterType(null);
          setCity(null);
          setProvince(null);
        }

        setSelectedCenter(null);
        const data = await getCenters(
          {
            Q: !params.reset ? (!!title ? title : undefined) : undefined,
            DoctorId: !params.reset
              ? doctor
                ? doctor.value
                : undefined
              : undefined,
            CenterType: !params.reset
              ? centerType
                ? centerType.value.toString()
                : undefined
              : undefined,
            CityId: !params.reset ? (city ? city.value : undefined) : undefined,
            ProvinceId: !params.reset
              ? city
                ? city.value
                : undefined
              : undefined,
            PageNumber: params.reset ? 1 : pageNumber,
            PageSize: 10,
          },
          {
            signal,
          },
        );

        return data;
      },
      (data) => {
        if (!data) return null;

        setCentersList(data);
      },
    );

  const value: ICtxValue = {
    states: {
      isLoading: isCentersLoading,
      centersList,
      title,
      doctor,
      centerType,
      city,
      province,
      pageNumber,
      selectedCenter,
    },
    actions: {
      setTitle,
      setDoctor,
      setCenterType,
      setCity,
      setProvince,
      setPageNumber,
      setSelectedCenter,
    },
    handlers: {
      getCentersList,
    },
  };

  return <CentersCtx value={value}>{children}</CentersCtx>;
};

const useCentersCtx = () => {
  const ctx = useContext(CentersCtx);
  if (!ctx)
    throw new Error(`useCentersCtx must be used within CentersProvider`);

  return ctx;
};

export { CentersProvider, useCentersCtx };
