"use client";

import { createContext, useContext, useRef, useState } from "react";

import { getInsuranceById, getInsurances } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { Status } from "@/constants/enums/status";
import { ICtxValue } from "./interface";
import { IGetInsuranceByIdResponse } from "@/modules/dashboard/services/models/IGetInsuranceByIdResponse";
import { IGetInsurancesResponse } from "@/modules/dashboard/services/models/IGetInsurancesResponse";

const InsurancesCtx = createContext<ICtxValue | null>(null);

const InsurancesProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [insurancesList, setInsurancesList] =
    useState<IGetInsurancesResponse | null>(null);
  const [insurance, setInsurance] = useState<IGetInsuranceByIdResponse | null>(
    null
  );
  const [selectedInsurance, setSelectedInsurance] = useState<
    IGetInsurancesResponse["list"][number] | null
  >(null);
  const [selectedInsurances, setSelectedInsurances] = useState<string[]>([]);
  const [title, setTitle] = useState("");
  const [isBaseInsurance, setIsBaseInsurance] = useState<Status>(Status.Active);
  const [pageNumber, setPageNumber] = useState(1);

  const getInsurancesList = async (reset?: boolean) => {
    try {
      if (!userInfo || userInfo.userType !== User.Center)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin.)"
        );

      setIsLoading(true);
      setSelectedInsurance(null);
      if (reset) {
        setTitle("");
        setIsBaseInsurance(Status.Active);
      }

      const data = await getInsurances({
        Title: reset ? undefined : !!title ? title : undefined,
        IsBaseInsurance: reset ? true : !!isBaseInsurance,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setInsurancesList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getInsurance = async () => {
    try {
      if (!userInfo || userInfo.userType !== User.Center)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin.)"
        );

      if (!selectedInsurance)
        return console.error("Center ServiceId is not passed!");

      setIsLoading(true);

      const data = await getInsuranceById(selectedInsurance.id);
      if (!data) return;

      setInsurance(data);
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
      insurancesList,
      insurance,
      selectedInsurance,
      title,
      isBaseInsurance,
      selectedInsurances,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setInsurancesList,
      setInsurance,
      setSelectedInsurance,
      setTitle,
      setIsBaseInsurance,
      setSelectedInsurances,
    },
    handlers: {
      getInsurancesList,
      getInsurance,
    },
  };

  return <InsurancesCtx value={value}> {children}</InsurancesCtx>;
};

const useInsurancesCtx = () => useContext(InsurancesCtx)!;

export { InsurancesProvider, useInsurancesCtx };
