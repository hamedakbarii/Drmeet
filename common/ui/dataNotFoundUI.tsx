"use client";

import { useRouter } from "next/navigation";

import { ButtonUI } from "./buttonUI";

interface DataNotFoundUIProps {
  title: string;
}

export const DataNotFoundUI = ({ title }: DataNotFoundUIProps) => {
  const router = useRouter();

  return (
    <div className="h-full flex flex-col justify-center items-center gap-2">
      <p>{title}</p>
      <ButtonUI onClick={() => router.back()}>برگشت</ButtonUI>
    </div>
  );
};
