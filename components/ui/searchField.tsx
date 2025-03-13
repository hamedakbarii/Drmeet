"use client";

import { useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { FormLabel } from "@mui/material";

import { TextFieldUI } from "./textFieldUI";

interface SearchFieldProps {
  label: string;
  queryOn: string;
}

export const SearchField = ({ label, queryOn }: SearchFieldProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);

  const handleSearch = (term: string) => {
    timer && clearTimeout(timer);

    const tId = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (term) {
        params.set(queryOn, term);
      } else {
        params.delete(queryOn);
      }

      router.replace(`${pathname}?${params.toString()}`);
    }, 700);

    setTimer(tId);
  };
  return (
    <>
      <FormLabel htmlFor="search">{label}</FormLabel>
      <TextFieldUI
        id="search"
        fullWidth
        defaultValue={searchParams.get(queryOn)?.toString()}
        onChange={handleSearch}
      />
    </>
  );
};
