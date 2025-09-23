"use client";

import React from "react";

import { useAppLocalStorageStore } from "../providers/localStorageStoreProvider";

interface AuthCheckProps {
  children: React.ReactElement<{ isAuthorized: boolean }>;
}

export const AuthCheck = ({ children }: AuthCheckProps) => {
  const user = useAppLocalStorageStore((s) => s.userInfo);

  const isAuthorized = !!user;

  return <>{React.cloneElement(children, { isAuthorized })}</>;
};
