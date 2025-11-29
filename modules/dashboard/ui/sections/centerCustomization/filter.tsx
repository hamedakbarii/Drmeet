"use client";

import { useState } from "react";

import { getCenterDoctors } from "@/common/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useCenterCustomizationCtx } from "../../context/centerCustomization";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ICONS } from "@/constants/icons";
import { ISelectListParams } from "@/constants/types";
import { User } from "@/constants/enums/user";

export const Filter = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { doctorId, isLoading },
    actions: { setDoctorId },
    handlers: { getLayoutItems },
  } = useCenterCustomizationCtx();

  const [centerDoctorOptions, setCenterDoctorOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const loadCenterDoctorOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    if (
      !workPlace ||
      !workPlace.centerId ||
      !userInfo ||
      !userInfo.userRoles.includes(User.Center)
    ) {
      console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
      );

      return;
    }

    const { centerId } = workPlace;

    // TODO: Use getCenterDoctorSelectList
    const data = await getCenterDoctors(
      {
        CenterId: centerId,
        Title: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal }
    );
    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.fullName,
      value: d.id,
    }));

    setCenterDoctorOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
    );

    return data;
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getLayoutItems();
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-center gap-2 lg:max-w-xs"
    >
      <AutocompleteCustom
        disabled={isLoading}
        loading={isLoading}
        fullWidth
        label="پزشک"
        selectOption={centerDoctorOptions}
        value={centerDoctorOptions.find((o) => o.value === doctorId) || null}
        onChange={(o) => setDoctorId(o ? o.value : null)}
        onLoadMore={loadCenterDoctorOptions}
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
