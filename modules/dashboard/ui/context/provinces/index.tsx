"use client";

import { createContext, useContext, useState } from "react";

import {
  getAvailableServiceById,
  getIranProvinces,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { ICtxValue } from "./interface";
import { IGetIranProvincesResponse } from "@/modules/dashboard/services/models/IGetIranProvincesResponse";
import { IGetIranProvinceByIdResponse } from "@/modules/dashboard/services/models/IGetIranProvinceByIdResponse";

const ProvincesCtx = createContext<ICtxValue | null>(null);

const ProvincesProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [provincesList, setProvincesList] =
    useState<IGetIranProvincesResponse | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<
    IGetIranProvincesResponse["list"][number] | null
  >(null);
  const [province, setProvince] = useState<IGetIranProvinceByIdResponse | null>(
    null
  );
  const [title, setTitle] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const getProvinces = async (reset?: boolean) => {
    try {
      if (
        !userInfo ||
        !userInfo.userRoles.some((r) => [User.Admin, User.Center].includes(r))
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin/Center.)"
        );

      setIsLoading(true);
      setSelectedProvince(null);
      if (reset) {
        setTitle("");
      }

      const data = await getIranProvinces({
        Title: reset ? undefined : !!title ? title : undefined,
        PageNumber: pageNumber,
        PageSize: 15,
      });
      if (!data) return;

      setProvincesList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getProvinceById = async () => {
    try {
      if (!userInfo || !userInfo.userRoles.includes(User.Admin))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin.)"
        );

      if (!selectedProvince)
        return console.error("Center ServiceId is not passed!");

      setIsLoading(true);

      const data = await getAvailableServiceById(selectedProvince.id);
      if (!data) return;

      setProvince(data);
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
      provincesList,
      selectedProvince,
      province,
      title,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setSelectedProvince,
      setProvince,
      setTitle,
    },
    handlers: {
      getProvinces,
      getProvinceById,
    },
  };

  return <ProvincesCtx value={value}> {children}</ProvincesCtx>;
};

const useProvincesCtx = () => useContext(ProvincesCtx)!;

export { ProvincesProvider, useProvincesCtx };
