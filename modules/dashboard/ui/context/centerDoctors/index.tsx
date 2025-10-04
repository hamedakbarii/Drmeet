"use client";

import { createContext, useContext, useState } from "react";

import { getCenterDoctors } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums/user";
import { ICtxValue } from "./interface";
import { IGetCenterDoctorsResponse } from "@/common/services/models/IGetCenterDoctorsResponse";

const CenterDoctorsCtx = createContext<ICtxValue | null>(null);

const CenterDoctorsProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [doctorsList, setDoctorsList] =
    useState<IGetCenterDoctorsResponse | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<
    IGetCenterDoctorsResponse["list"][number] | null
  >(null);
  const [title, setTitle] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });

  const getCenterDoctorsList = async (reset?: boolean) => {
    try {
      if (!userInfo || User.Center !== userInfo.userType)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      setIsLoading(true);

      if (reset) {
        setTitle("");
      }

      const data = await getCenterDoctors({
        CenterId: userInfo.user.id,
        Title: reset ? undefined : !!title ? title : undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setDoctorsList(data);
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: {
      isLoading,
      doctorsList,
      title,
      pageNumber,
      selectedDoctor,
      actions,
    },
    actions: {
      setTitle,
      setPageNumber,
      setSelectedDoctor,
      setActions,
    },
    handlers: { getCenterDoctorsList },
  };

  return <CenterDoctorsCtx value={value}>{children}</CenterDoctorsCtx>;
};

const useCenterDoctorsCtx = () => useContext(CenterDoctorsCtx)!;

export { CenterDoctorsProvider, useCenterDoctorsCtx };
