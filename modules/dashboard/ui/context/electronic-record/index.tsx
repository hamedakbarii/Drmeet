"use client";

import { createContext, useContext, useState } from "react";

import { ICtxValue } from "./interface";

const ElectronicRecordCtx = createContext<ICtxValue | null>(null);

const ElectronicRecordProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [centerId, setCenterId] = useState<number | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const value: ICtxValue = {
    states: { centerId, isSearching },
    actions: { setCenterId, setIsSearching },
  };

  return <ElectronicRecordCtx value={value}>{children}</ElectronicRecordCtx>;
};

const useElectronicRecordCtx = () => {
  const ctx = useContext(ElectronicRecordCtx);
  if (!ctx) {
    throw new Error(
      "ElectronicRecordCtx must be used within a ElectronicRecordProvider"
    );
  }
  return ctx;
};

export { ElectronicRecordProvider, useElectronicRecordCtx };
