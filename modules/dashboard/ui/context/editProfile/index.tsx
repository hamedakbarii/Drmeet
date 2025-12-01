"use client";

import { createContext, useContext, useState } from "react";

import { ICtxValue } from "./models";
import { CenterProfile } from "@/constants/enums/centerProfile";

const EditCenterProfileCtx = createContext<ICtxValue | null>(null);

const EditProfileProvider = ({ children }: { children: React.ReactNode }) => {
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

const useEditProfileCtx = () => {
  const ctx = useContext(EditCenterProfileCtx);
  if (!ctx) {
    throw new Error(
      "EditCenterProfileCtx must be used within a ReceptionRecordsProvider"
    );
  }
  return ctx;
};

export { EditProfileProvider, useEditProfileCtx };
