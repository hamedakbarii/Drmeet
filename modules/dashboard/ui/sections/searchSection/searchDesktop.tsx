"use client";

import { useTransition } from "react";

import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";
import { wait } from "@/lib/wait";

import { ButtonUI } from "@/common/ui/buttonUI";
import { SearchField } from "@/common/ui/searchField";

import { ICONS } from "@/constants/icons";
import { utils } from "@hassanmojab/react-modern-calendar-datepicker";
import { DatePickerUI } from "@/common/ui/datePickerUI";

interface SearchDesktopProps {
  closeFunction?: () => void;
}

export const SearchDesktop = ({ closeFunction }: SearchDesktopProps) => {
  const searchParams = useGetAllSearchParams();
  const [isPending, startTransition] = useTransition();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    startTransition(async () => {
      await wait(2000);
      console.log(searchParams);
      if (closeFunction) closeFunction();
    });
  };

  const today = utils("fa").getToday();

  return (
    <form onSubmit={handleSearch}>
      <div className="flex flex-col lg:flex-row items-center justify-start gap-2">
        <div className="w-full lg:max-w-[200px]">
          <SearchField
            disabled={isPending}
            queryOn="doctorName"
            label="نام پزشک"
            placeholder="نام پزشک را وارد کنید"
          />
        </div>
        <div className="flex flex-col">
          <label className="mr-1">تاریخ</label>
          <DatePickerUI
            mode="range"
            updateUrl
            queryKeys={{
              from: "from",
              upTo: "upTo",
            }}
            maximumDate={today}
          />
        </div>
        <ButtonUI
          disabled={isPending}
          type="submit"
          className="!w-full lg:!w-fit lg:!h-fit !bg-primary disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit !mt-5"
        >
          {isPending ? (
            <ICONS.Loader className="size-5 animate-spin" />
          ) : (
            <ICONS.Search className="size-5" />
          )}
        </ButtonUI>
      </div>
    </form>
  );
};
