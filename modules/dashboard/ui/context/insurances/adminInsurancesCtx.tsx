"use client";

import { createContext, useContext, useState } from "react";

import { getInsuranceById, getInsurances } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { Status } from "@/constants/enums/status";
import { IAdminInsuranceValue } from "./interface";
import { IGetInsuranceByIdResponse } from "@/modules/dashboard/services/models/IGetInsuranceByIdResponse";
import { IGetInsurancesResponse } from "@/modules/dashboard/services/models/IGetInsurancesResponse";
import { IGetCenterInsuranceContractsResponse } from "@/modules/dashboard/services/models/IGetCenterInsuranceContractsResponse";

const AdminInsurancesCtx = createContext<IAdminInsuranceValue | null>(null);

const AdminInsurancesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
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
  const [title, setTitle] = useState("");
  const [isBaseInsurance, setIsBaseInsurance] = useState<Status>(Status.Active);
  const [pageNumber, setPageNumber] = useState(1);

  const { onSubmit: getInsurancesList } = useAbortableCall<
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

  const value: IAdminInsuranceValue = {
    states: {
      isLoading,
      insurancesList,
      insurance,
      selectedInsurance,
      title,
      isBaseInsurance,
      pageNumber,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setTitle,
      setInsurancesList,
      setInsurance,
      setSelectedInsurance,
      setIsBaseInsurance,
    },
    handlers: {
      getInsurancesList,
      getInsurance,
    },
  };

  return <AdminInsurancesCtx value={value}> {children}</AdminInsurancesCtx>;
};

const useAdminInsurancesCtx = () => useContext(AdminInsurancesCtx)!;

export { AdminInsurancesProvider, useAdminInsurancesCtx };
