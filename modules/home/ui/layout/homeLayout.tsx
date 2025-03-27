"use client";

import { HeroSection } from "../sections/heroSection/heroSection";

import { SearchParamsTypes } from "@/constants/types";

interface HomeViewProps {
  searchParams: SearchParamsTypes;
}

export const HomeLayout = ({ searchParams }: HomeViewProps) => {
  return <HeroSection searchParams={searchParams} />;
};
