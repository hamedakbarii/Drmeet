"use client";

import { HeroSection } from "../sections/heroSection/heroSection";

import { SearchParamsTypes } from "@/constants/types";

interface HomeViewProps {
  searchParams: SearchParamsTypes;
}

export const HomeView = ({ searchParams }: HomeViewProps) => {
  return <HeroSection searchParams={searchParams} />;
};
