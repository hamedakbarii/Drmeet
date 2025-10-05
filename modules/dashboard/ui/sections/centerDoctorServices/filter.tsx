"use client";

import { cn } from "@/lib/cn";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { useCenterDoctorServicesCtx } from "../../context/centerDoctorServices";

import { ICONS } from "@/constants/icons";

interface FilterProps {
  className?: string;
}

export const Filter = ({ className }: FilterProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, title },
    actions: { setTitle },
    handlers: { getServices },
  } = useCenterDoctorServicesCtx();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    if (!userInfo) return;

    e.preventDefault();
    e.stopPropagation();

    await getServices();
  };

  return (
    <form
      onSubmit={handleSearch}
      className={cn("w-full flex items-start gap-2 sm:max-w-sm", className)}
    >
      <TextFieldUI
        disabled={isLoading}
        label="عنوان"
        fullWidth
        value={title}
        onChange={(v) => setTitle(v)}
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
