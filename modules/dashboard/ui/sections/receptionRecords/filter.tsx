"use client";

import { useEffect, useState } from "react";

import { getCenters } from "@/common/services";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useReceptionRecordsCtx } from "../../context/receptionRecord";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ICONS } from "@/constants/icons";

export const Filter = () => {
  const { data, dispatchCenters } = useAppLocalStorageStore((s) => s);
  const {
    states: { center, isLoading },
    actions: { setCenter, setIsLoading },
    handlers: { getReceptionRecords },
  } = useReceptionRecordsCtx();

  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const getCentersOptions = async () => {
    try {
      setIsLoading(true);

      // TODO: Add infinite loading
      if (!data.centers) {
        const res = await getCenters({
          PageNumber: 1,
          PageSize: 50,
        });
        if (!res || !res.data) return;

        const { data } = res;
        const options = data.list.map((item) => ({
          label: item.name,
          value: item.id,
        }));

        dispatchCenters(data.list);
        return setCenterOptions(options);
      } else {
        const options = data.centers.map((c) => ({
          label: c.name,
          value: c.id,
        }));

        return setCenterOptions(options);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getReceptionRecords();
  };

  useEffect(() => {
    getCentersOptions();
  }, []);

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-center gap-2 lg:max-w-xs"
    >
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
        className="!w-fit lg:!h-fit !bg-secondary disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit"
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
