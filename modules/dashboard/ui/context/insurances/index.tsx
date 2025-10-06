"use client";

import { createContext, useContext, useState } from "react";

import {
  getCenterInsuranceContracts,
  getCenterSupplementInsuranceContracts,
  getInsuranceById,
  getInsurances,
} from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { Status } from "@/constants/enums/status";
import { ICtxValue } from "./interface";
import { IGetInsuranceByIdResponse } from "@/modules/dashboard/services/models/IGetInsuranceByIdResponse";
import { IGetInsurancesResponse } from "@/modules/dashboard/services/models/IGetInsurancesResponse";
import { IGetCenterInsuranceContractsResponse } from "@/modules/dashboard/services/models/IGetCenterInsuranceContractsResponse";
import { IGetCenterSupplementInsuranceContractsResponse } from "@/modules/dashboard/services/models/IGetCenterSupplementInsuranceContractsResponse";

type ICenterInsuranceContracts = IGetCenterInsuranceContractsResponse["user"];

const InsurancesCtx = createContext<ICtxValue | null>(null);

const InsurancesProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [insurancesList, setInsurancesList] =
    useState<IGetInsurancesResponse | null>(null);
  const [insurance, setInsurance] = useState<IGetInsuranceByIdResponse | null>(
    null
  );
  const [centetInsuranceList, setCentetInsuranceList] =
    useState<ICenterInsuranceContracts | null>(null);
  const [selectedInsurance, setSelectedInsurance] = useState<
    IGetInsurancesResponse["list"][number] | null
  >(null);
  const [selectedBaseInsurances, setSelectedBaseInsurances] = useState<
    string[]
  >([]);
  const [selectedSupplementInsurances, setSelectedSupplementInsurances] =
    useState<string[]>([]);
  const [title, setTitle] = useState("");
  const [isBaseInsurance, setIsBaseInsurance] = useState<Status>(Status.Active);
  const [pageNumber, setPageNumber] = useState(1);

  const { onSubmit: getInsurancesListByAdmin } = useAbortableCall<
    { reset?: boolean; isBaseInsuranceForce?: boolean },
    void | IGetInsurancesResponse | null
  >(
    async ({ reset, isBaseInsuranceForce }, { signal }) => {
      if (!userInfo || ![User.Center, User.Admin].includes(userInfo.userType)) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin/Center.)"
        );
        return null;
      }

      setSelectedInsurance(null);
      if (reset) {
        setTitle("");
        setIsBaseInsurance(Status.Active);
      }

      const data = await getInsurances(
        {
          Title: reset ? undefined : !!title ? title : undefined,
          IsBaseInsurance: reset
            ? true
            : isBaseInsuranceForce ?? !!isBaseInsurance,
          PageNumber: pageNumber,
          PageSize: 10,
        },
        { signal }
      );

      return data;
    },
    (result) => {
      if (!result) return;

      setInsurancesList(result);
    },
    (error) => console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error),
    (isPending) => setIsLoading(isPending)
  );

  const { onSubmit: getInsurancesListByCenter } = useAbortableCall<
    { reset?: boolean },
    | void
    | IGetCenterSupplementInsuranceContractsResponse
    | IGetCenterInsuranceContractsResponse
    | null
  >(
    async ({ reset }, { signal }) => {
      if (!userInfo || User.Center !== userInfo.userType) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );
        return null;
      }

      setSelectedInsurance(null);
      if (reset) {
        setTitle("");
        setIsBaseInsurance(Status.Active);
      }

      if (isBaseInsurance === Status.Active || reset) {
        const data = await getCenterInsuranceContracts(
          {
            Title: reset ? undefined : !!title ? title : undefined,
            PageNumber: pageNumber,
            PageSize: 10,
          },
          { signal }
        );

        return data;
      }
      if (isBaseInsurance === Status.DeActive) {
        const data = await getCenterSupplementInsuranceContracts(
          {
            Title: reset ? undefined : !!title ? title : undefined,
            PageNumber: pageNumber,
            PageSize: 10,
          },
          { signal }
        );

        return data;
      }
    },
    (result) => {
      if (!result) return;

      const centerInsurances = result.user;
      setCentetInsuranceList(centerInsurances);
      setSelectedBaseInsurances(centerInsurances.list.map((c) => c.id));
    },
    (error) => console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error),
    (isPending) => setIsLoading(isPending)
  );

  const getInsurance = async () => {
    try {
      if (!userInfo || ![User.Center, User.Admin].includes(userInfo.userType))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin/Center.)"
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
      selectedBaseInsurances,
      selectedSupplementInsurances,
      centetInsuranceList,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setInsurancesList,
      setInsurance,
      setSelectedInsurance,
      setTitle,
      setIsBaseInsurance,
      setSelectedBaseInsurances,
      setSelectedSupplementInsurances,
    },
    handlers: {
      getInsurancesListByAdmin,
      getInsurancesListByCenter,
      getInsurance,
    },
  };

  return <InsurancesCtx value={value}> {children}</InsurancesCtx>;
};

const useInsurancesCtx = () => useContext(InsurancesCtx)!;

export { InsurancesProvider, useInsurancesCtx, type ICenterInsuranceContracts };
