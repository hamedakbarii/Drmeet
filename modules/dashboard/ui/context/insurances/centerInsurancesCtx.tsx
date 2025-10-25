"use client";

import { createContext, useContext, useState } from "react";

import {
  getCenterInsuranceContracts,
  getCenterSupplementInsuranceContracts,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { User } from "@/constants/enums/user";
import { Status } from "@/constants/enums/status";
import { ICenterInsuranceValue } from "./interface";
import { IGetCenterInsuranceContractsResponse } from "@/modules/dashboard/services/models/IGetCenterInsuranceContractsResponse";

type ICenterInsuranceContracts = IGetCenterInsuranceContractsResponse["user"];

const CenterInsurancesCtx = createContext<ICenterInsuranceValue | null>(null);

const CenterInsurancesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const [isLoading, setIsLoading] = useState(false);
  const [centerInsurancesList, setCenterInsurancesList] =
    useState<ICenterInsuranceContracts | null>(null);
  const [selectedCenterInsurance, setSelectedCenterInsurance] = useState<
    ICenterInsuranceContracts["list"][number] | null
  >(null);
  const [selectedBaseInsurances, setSelectedBaseInsurances] = useState<
    number[]
  >([]);
  const [selectedSupplementInsurances, setSelectedSupplementInsurances] =
    useState<number[]>([]);
  const [title, setTitle] = useState("");
  const [isBaseInsurance, setIsBaseInsurance] = useState<Status>(Status.Active);
  const [pageNumber, setPageNumber] = useState(1);

  const getInsurancesList = async (reset?: boolean) => {
    try {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      ) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );
        return;
      }

      const { centerId } = workPlace;

      setIsLoading(true);
      setSelectedCenterInsurance(null);
      if (reset) {
        setTitle("");
        setIsBaseInsurance(Status.Active);
      }

      if (isBaseInsurance === Status.Active || reset) {
        const data = await getCenterInsuranceContracts({
          CenterId: centerId,
          Title: reset ? undefined : !!title ? title : undefined,
          PageNumber: pageNumber,
          PageSize: 10,
        });
        if (!data) return;
        const centerInsurances = data.user;

        setCenterInsurancesList(centerInsurances);
        setSelectedBaseInsurances(centerInsurances.list.map((c) => c.id));
      }
      if (isBaseInsurance === Status.DeActive) {
        const data = await getCenterSupplementInsuranceContracts({
          CenterId: centerId,
          Title: reset ? undefined : !!title ? title : undefined,
          PageNumber: pageNumber,
          PageSize: 10,
        });
        if (!data) return;

        const centerInsurances = data.user;

        setCenterInsurancesList(centerInsurances);
        setSelectedSupplementInsurances(centerInsurances.list.map((c) => c.id));
      }
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICenterInsuranceValue = {
    states: {
      isLoading,
      pageNumber,
      centerInsurancesList,
      selectedCenterInsurance,
      title,
      isBaseInsurance,
      selectedBaseInsurances,
      selectedSupplementInsurances,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setSelectedCenterInsurance,
      setTitle,
      setIsBaseInsurance,
      setSelectedBaseInsurances,
      setSelectedSupplementInsurances,
    },
    handlers: {
      getInsurancesList,
    },
  };

  return <CenterInsurancesCtx value={value}> {children}</CenterInsurancesCtx>;
};

const useCenterInsurancesCtx = () => useContext(CenterInsurancesCtx)!;

export {
  CenterInsurancesProvider,
  useCenterInsurancesCtx,
  type ICenterInsuranceContracts,
};
