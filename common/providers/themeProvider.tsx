"use client";

import React, { useEffect, useState } from "react";
import { ThemeProvider as ThemeProviderMUI } from "@mui/material/styles";

import { useAuthTokenExpirySync } from "@/hooks/useAuthTokenExpirySync";

import { theme } from "@/config/theme";
import { AppStoreKey } from "@/constants/queryKeys";

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isMounted, setIsMounted] = useState(false);

  useAuthTokenExpirySync({
    cookieName: AppStoreKey,
    localStorageKey: AppStoreKey,
  });

  useEffect(() => {
    if (!isMounted) setIsMounted(true);
  }, [isMounted]);

  if (!isMounted) return null;

  return <ThemeProviderMUI theme={theme}>{children}</ThemeProviderMUI>;
};
