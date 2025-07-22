"use client";

import React, { useEffect, useState } from "react";
import { ThemeProvider as ThemeProviderMUI } from "@mui/material/styles";
import { theme } from "@/config/theme";

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (!isMounted) setIsMounted(true);
  }, [isMounted]);

  if (!isMounted) return null;

  return <ThemeProviderMUI theme={theme}>{children}</ThemeProviderMUI>;
};
