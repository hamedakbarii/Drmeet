"use client";

import { useState } from "react";

import { getDoctorsSelectList } from "@/modules/doctors/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useDoctorTariffsCtx } from "../../context/doctorTariff";

import { ICONS } from "@/constants/icons";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";
import { User } from "@/constants/enums";
import { AccessControl } from "@/lib/accessControl";
import { getCenterSelectList } from "@/common/services";

export const Filter = () => {
  const {
    states: { isLoading, doctor, center },
    actions: { setDoctor, setCenter },
    handlers: { getTariffs },
  } = useDoctorTariffsCtx();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const [doctorsList, setDoctorsList] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);
  const [centersList, setCentersList] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getTariffs();
  };

  const loadCenters = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getCenterSelectList(
      {
        Q: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal }
    );
    if (!data) return;

    const options = data.list.map((item) => ({
      label: item.name,
      value: item.id,
      picture: item.picture?.startsWith("/") ? item.picture : null,
    }));
    setCentersList((prev) =>
      params.PageNumber === 1 ? options : [...prev, ...options]
    );

    return data;
  };

  const loadCenterDoctors = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const { hasAccess, message } = AccessControl(
      [User.Center],
      userInfo?.userRoles
    );
    if (!hasAccess) {
      console.error(message);
      return;
    }
    if (!workPlace || !workPlace.centerId) return;

    const { centerId } = workPlace;

    const data = await getDoctorsSelectList(
      {
        CenterId: centerId,
        Q: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal }
    );
    if (!data) return;

    const options = data.list.map((item) => ({
      label: item.fullName,
      value: item.id,
      picture: item.picture?.startsWith("/") ? item.picture : null,
    }));
    setDoctorsList((prev) =>
      params.PageNumber === 1 ? options : [...prev, ...options]
    );

    return data;
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex flex-col sm:flex-row items-start gap-2 lg:max-w-xl xl:max-w-2xl"
    >
      <AutocompleteCustom
        disabled={isLoading}
        label="مرکز"
        fullWidth
        selectOption={centersList}
        onLoadMore={loadCenters}
        value={center}
        onChange={setCenter}
      />
      <AutocompleteCustom
        disabled={isLoading}
        label="پزشک"
        fullWidth
        selectOption={doctorsList}
        onLoadMore={loadCenterDoctors}
        value={doctor}
        onChange={setDoctor}
      />

      <ButtonUI
        disabled={isLoading}
        type="submit"
        className="!w-fit lg:!h-fit !bg-primary disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit"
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
