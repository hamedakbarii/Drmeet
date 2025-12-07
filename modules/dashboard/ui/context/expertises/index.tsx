"use client";

import { createContext, useContext, useState } from "react";

import { getExpertises, getExpertiseById } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { ICtxValue } from "./interface";
import { IGetExpertiseByIdResponse } from "@/modules/dashboard/services/models/IGetExpertiseByIdResponse";
import { IGetExpertisesResponse } from "@/modules/dashboard/services/models/IGetExpertisesResponse";

const ExpertisesCtx = createContext<ICtxValue | null>(null);

const ExpertisesProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [expertiseList, setExpertiseList] =
    useState<IGetExpertisesResponse | null>(null);
  const [expertise, setExpertise] = useState<IGetExpertiseByIdResponse | null>(
    null
  );
  const [selectedExpertise, setSelectedExpertise] = useState<
    IGetExpertisesResponse["list"][number] | null
  >(null);
  const [title, setTitle] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const getExpertiseList = async (reset?: boolean) => {
    try {
      if (!userInfo || !userInfo.userRoles.some((r) => [User.Admin, User.Center].includes(r)))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin/Center.)"
        );

      setIsLoading(true);
      setSelectedExpertise(null);
      if (reset) {
        setTitle("");
      }

      const data = await getExpertises({
        Title: reset ? undefined : !!title ? title : undefined,
        PageNumber: pageNumber,
        PageSize: 20,
      });
      if (!data) return;

      setExpertiseList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getExpertise = async () => {
    try {
      if (!userInfo || userInfo.userRoles.some((r) => [User.Admin, User.Center].includes(r)))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin/Center.)"
        );

      if (!selectedExpertise)
        return console.error("Center ServiceId is not passed!");

      setIsLoading(true);

      const data = await getExpertiseById(selectedExpertise.id);
      if (!data) return;

      setExpertise(data);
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
      expertiseList,
      expertise,
      selectedExpertise,
      title,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setSelectedExpertise,
      setExpertise,
      setTitle,
    },
    handlers: {
      getExpertiseList,
      getExpertise,
    },
  };

  return <ExpertisesCtx value={value}> {children}</ExpertisesCtx>;
};

const useExpertisesCtx = () => useContext(ExpertisesCtx)!;

export { ExpertisesProvider, useExpertisesCtx };
