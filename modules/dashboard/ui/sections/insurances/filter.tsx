"use client";

import { useEffect } from "react";

import { cn } from "@/lib/cn";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useInsurancesCtx } from "../../context/insurances";

import { ICONS } from "@/constants/icons";
import { Status } from "@/constants/enums/status";
import { User } from "@/constants/enums/user";

interface FilterProps {
  className?: string;
}

const StatusOptions = [
  {
    label: "پایه",
    value: Status.Active.toString(),
  },
  {
    label: "تکمیلی",
    value: Status.DeActive.toString(),
  },
];

export const Filter = ({ className }: FilterProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const {
    states: { isLoading, title, isBaseInsurance },
    actions: { setTitle, setIsBaseInsurance },
    handlers: { getInsurancesListByAdmin, getInsurancesListByCenter },
  } = useInsurancesCtx();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    if (!userInfo) return;

    e.preventDefault();
    e.stopPropagation();

    switch (userInfo.userType) {
      case User.Admin:
        return await getInsurancesListByAdmin({});
      case User.Center:
        return await getInsurancesListByCenter({});
    }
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
      <AutocompleteCustom
        disabled={isLoading}
        fullWidth
        selectOption={StatusOptions}
        value={
          StatusOptions.find((o) => o.value === isBaseInsurance.toString()) ||
          null
        }
        onChange={(o) => {
          if (!o) return setIsBaseInsurance(Status.DeActive);

          return setIsBaseInsurance(+o.value);
        }}
        label="نوع بیمه"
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
