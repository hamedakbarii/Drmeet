"use client";

import { CacheProvider as CacheProviderMui } from "@emotion/react";

import { rtlCache } from "@/config/theme";

interface CacheProviderProps {
  children: React.ReactNode;
}
export const CacheProvider = ({ children }: CacheProviderProps) => {
  return <CacheProviderMui value={rtlCache}>{children}</CacheProviderMui>;
};
