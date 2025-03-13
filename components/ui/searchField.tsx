"use client";

import { useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

import { ITextFieldUiKitProps, TextFieldUI } from "./textFieldUI";

interface SearchFieldProps extends ITextFieldUiKitProps {
  queryOn: string;
}

export const SearchField = ({ queryOn, ...props }: SearchFieldProps) => {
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
    <TextFieldUI
      {...props}
      id="search"
      fullWidth
      defaultValue={searchParams.get(queryOn)?.toString()}
      onChange={handleSearch}
    />
  );
};
