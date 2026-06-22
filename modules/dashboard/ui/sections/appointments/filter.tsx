"use client";

import { useState } from "react";

import { getDoctorsSelectList } from "@/modules/doctors/services";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { DatePickerUI } from "@/common/ui/datePickerUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useAppointmentsCtx } from "../../context/appointments";

import { ICONS } from "@/constants/icons";
import { ISelectListParams } from "@/constants/types";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { DayRange } from "@hassanmojab/react-modern-calendar-datepicker";
import { AppointmentType, AppointmentTypeLabel } from "@/constants/enums";
import { cn } from "@/lib/cn";

const appointmentTypeOptions = Object.entries(AppointmentType)
  .filter(([, value]) => typeof value === "number")
  .map(([, value]) => ({
    label: AppointmentTypeLabel[value as AppointmentType],
    value: value as AppointmentType,
  }));

export const Filter = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const {
    states: { isLoading, date, appointmentType, doctor },
    actions: { setAppointmentType, setDate, setDoctor },
    handlers: { getAppointments },
  } = useAppointmentsCtx();

  const [doctorOptions, setDoctorOptions] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);

  const loadDoctorOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    if (!userInfo) return;

    const data = await getDoctorsSelectList(
      {
        Q: params.searchedValue,
        CenterId: userInfo.user.personalInfo.customId,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal },
    );
    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.fullName,
      value: d.id,
      picture: d.picture?.startsWith("/") ? d.picture : null,
    }));

    setDoctorOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    return data;
  };

  // const loadPatientOptions = async (
  //   params: ISelectListParams,
  //   signal?: AbortSignal
  // ) => {
  //   if (!userInfo) return;

  //   const data = await getPatientSelectList(
  //     {
  //       Q: params.searchedValue,
  //       PageNumber: params.PageNumber,
  //       PageSize: params.PageSize,
  //     },
  //     { signal }
  //   );
  //   if (!data) return;

  //   const newOptions = data.list.map((d) => ({
  //     label: d.name,
  //     value: d.id,
  //     picture: d.picture?.startsWith("/") ? d.picture : null,
  //   }));

  //   setPatientOptions((prev) =>
  //     params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
  //   );

  //   return data;
  // };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    getAppointments({});
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex flex-wrap md:flex-nowrap items-start gap-2 md:max-w-full xl:max-w-3/5 2xl:max-w-1/2"
    >
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        loading={isLoading}
        label="نوع رزرو"
        selectOption={appointmentTypeOptions}
        value={appointmentType}
        onChange={(o) => setAppointmentType(o ? o : appointmentTypeOptions[0])}
        className="xl:!max-w-[160px]"
      />
      <DatePickerUI
        disabled={isLoading}
        fullWidth
        mode="range"
        value={date}
        onChange={(v) => setDate(v as DayRange)}
      />
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        loading={isLoading}
        label="پزشک"
        selectOption={doctorOptions}
        value={doctor}
        onChange={setDoctor}
        onLoadMore={loadDoctorOptions}
      />
      <ButtonUI
        disabled={isLoading}
        type="submit"
        className="!w-fit lg:!h-fit !px-3 !py-2.5 !min-w-fit !bg-primary"
      >
        {isLoading ? (
          <ICONS.Loader className="size-5 animate-spin" />
        ) : (
          <ICONS.Search className="size-5" />
        )}
      </ButtonUI>
      <ButtonUI
        disabled={isLoading}
        color="secondary"
        className="!w-fit lg:!h-fit !px-3 !py-2.5 !min-w-fit"
        onClick={() => getAppointments({ isReset: true })}
      >
        <ICONS.Refresh className={cn("size-5", isLoading && "animate-spin")} />
      </ButtonUI>
    </form>
  );
};
