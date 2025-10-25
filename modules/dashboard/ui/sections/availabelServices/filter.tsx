"use client";

import { useEffect } from "react";

import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useAvailableServicesCtx } from "../../context/availableServices";

import { ICONS } from "@/constants/icons";
import { Status } from "@/constants/enums/status";
import { User } from "@/constants/enums/user";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

interface FilterProps {
  showStatus?: boolean;
  className?: string;
}

const StatusOptions = [
  {
    label: "فعال",
    value: Status.Active,
  },
  {
    label: "غیرفعال",
    value: Status.DeActive,
  },
];

export const Filter = ({ className, showStatus = true }: FilterProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading, title, status },
    actions: { setTitle, setStatus },
    handlers: { getServicesByAdmin, getServicesByCenter },
  } = useAvailableServicesCtx();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    if (!workPlace || !workPlace.userType) return;

    e.preventDefault();
    e.stopPropagation();

    const { userType } = workPlace;
    switch (userType) {
      case User.Admin:
        return await getServicesByAdmin();
      case User.Center:
        return await getServicesByCenter();
    }
  };

  useEffect(() => {
    if (showStatus) return;

    setStatus(Status.Active);
  }, [showStatus]);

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

      {showStatus && (
        <AutocompleteCustom
          disabled={isLoading}
          fullWidth
          selectOption={StatusOptions}
          value={StatusOptions.find((o) => o.value === status) || null}
          onChange={(o) => {
            if (!o) return setStatus(null);

            return setStatus(o.value);
          }}
          label="وضعیت"
        />
      )}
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
