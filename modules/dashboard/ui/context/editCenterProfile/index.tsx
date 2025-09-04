"use client"

import { createContext, useContext, useState } from "react";

import { ICtxValue } from "./interface";
import { CenterProfile } from "@/constants/enums/centerProfile";

const EditCenterProfileCtx = createContext<ICtxValue | null>(null);

const EditCenterProfileProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [tab, setTab] = useState(CenterProfile.GeneralInfo);

  const value: ICtxValue = {
    states: {
      isLoading,
      tab,
    },
    actions: {
      setIsLoading,
      setTab,
    },
    handlers: {},
  };

  return <EditCenterProfileCtx value={value}>{children}</EditCenterProfileCtx>;
};

const useEditCenterProfileCtx = () => useContext(EditCenterProfileCtx)!;

export { EditCenterProfileProvider, useEditCenterProfileCtx };
