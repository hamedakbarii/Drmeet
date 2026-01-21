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

export const Filter = () => {
  const {
    states: { isLoading, doctor },
    actions: { setDoctor },
    handlers: { getTariffs },
  } = useDoctorTariffsCtx();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const [doctorsList, setDoctorsList] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getTariffs();
  };

  const loadCenterDoctors = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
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
    } catch (error) {
      console.log("ERROR_IN_SEARCHING_FOR_DOCTOR", error);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-start gap-2 sm:max-w-sm"
    >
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
