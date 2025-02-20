"use client";

import { useEffect, useState } from "react";

import { TextFieldUI } from "@/components/ui/textFieldUi";
import useDebounce from "@/hooks/useDebounce";
import { useRouter } from "next/navigation";

export const SearchInput = () => {
  const router = useRouter();

  const [value, setValue] = useState<string>("");

  const debouncedValue = useDebounce(value);

  // TODO: Add Search Logic
  useEffect(() => {}, [debouncedValue]);

  const handleSearch = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter") return;

    // TODO: Push query-string
    router.push(`doctors/`);
  };

  return (
    <TextFieldUI
      size="small"
      fullWidth
      className="py-1"
      value={value}
      onChange={(v) => setValue(v)}
      onKeyDown={handleSearch}
    />
  );
};
