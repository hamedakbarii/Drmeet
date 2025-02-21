"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import qs from "query-string";

import useDebounce from "@/hooks/useDebounce";

export const SearchInput = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [value, setValue] = useState(searchParams.get("doctorName") ?? "");
  const debouncedValue = useDebounce(value);

  useEffect(() => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          doctorName: debouncedValue,
        },
      },
      { skipEmptyString: true, skipNull: true }
    );

    router.push(url);
  }, [debouncedValue, router, pathname]);

  return (
    <input
      className="w-full rounded-lg px-2 py-1.5 text-lg font-medium border border-gray-50 text-gray-100 focus:outline-2 focus:outline-gray-50 focus:!border-none"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};
