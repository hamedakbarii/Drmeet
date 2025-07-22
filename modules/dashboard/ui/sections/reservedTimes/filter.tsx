"use client";

import { useEffect, useState } from "react";

import { getCenters } from "@/common/services";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useReservedTimesCtx } from "../../context/reservedTimes";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ICONS } from "@/constants/icons";

export const Filter = () => {
  const {
    states: { center, isLoading },
    actions: { setCenter, setIsLoading },
    handlers: { getReservedTimes },
  } = useReservedTimesCtx();

  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions[]
  >([]);

  const getCentersOptions = async () => {
    try {
      setIsLoading(true);

      const res = await getCenters({});
      if (!res || !res.data) return;

      const { data } = res;
      const options = data.list.map((item) => ({
        label: item.name,
        value: item.id,
      }));

      setCenterOptions(options);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getReservedTimes();
  };

  useEffect(() => {
    getCentersOptions();
  }, []);

  return (
    <form onSubmit={handleSearch} className="flex items-center gap-2 max-w-xs">
      <AutocompleteCustom
        disabled={isLoading}
        loading={isLoading}
        fullWidth
        label="مرکز"
        selectOption={centerOptions}
        value={center}
        onChange={(o) => setCenter(o)}
      />
      <ButtonUI
        disabled={isLoading}
        type="submit"
        className="!w-full lg:!w-fit lg:!h-fit !bg-[#5b61fa] disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit"
      >
        {isLoading ? (
          <ICONS.Loader className="size-5 animate-spin" />
        ) : (
          <ICONS.Search className="size-5" />
        )}
      </ButtonUI>
    </form>
  );
};
