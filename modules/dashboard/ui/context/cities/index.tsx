"use client";

import { createContext, useContext, useState } from "react";

import { getIranCities, getIranCityById } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { ICtxValue } from "./interface";
import { IGetIranCitiesResponse } from "@/modules/dashboard/services/models/IGetIranCitiesResponse";
import { IGetIranCityByIdResponse } from "@/modules/dashboard/services/models/IGetIranCityByIdResponse";

const CitiesCtx = createContext<ICtxValue | null>(null);

const CitiesProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [citiesList, setCitiesList] = useState<IGetIranCitiesResponse | null>(
    null
  );
  const [selectedCity, setSelectedCity] = useState<
    IGetIranCitiesResponse["list"][number] | null
  >(null);
  const [city, setCity] = useState<IGetIranCityByIdResponse | null>(null);
  const [title, setTitle] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const getCities = async (reset?: boolean) => {
    try {
      if (!userInfo || !userInfo.userRoles.some((r) => [User.Admin, User.Center].includes(r)))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin.)"
        );

      setIsLoading(true);
      setSelectedCity(null);
      if (reset) {
        setTitle("");
      }

      const data = await getIranCities({
        Title: reset ? undefined : !!title ? title : undefined,
        PageNumber: pageNumber,
        PageSize: 15,
      });
      if (!data) return;

      setCitiesList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCityById = async () => {
    try {
      if (!userInfo || !userInfo.userRoles.some((r) => [User.Admin, User.Center].includes(r)))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin.)"
        );

      if (!selectedCity)
        return console.error("Center ServiceId is not passed!");

      setIsLoading(true);

      const data = await getIranCityById(selectedCity.id);
      if (!data) return;

      setCity(data);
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
      citiesList,
      selectedCity,
      city,
      title,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setSelectedCity,
      setCity,
      setTitle,
    },
    handlers: {
      getCities,
      getCityById,
    },
  };

  return <CitiesCtx value={value}> {children}</CitiesCtx>;
};

const useCitiesCtx = () => useContext(CitiesCtx)!;

export { CitiesProvider, useCitiesCtx };
