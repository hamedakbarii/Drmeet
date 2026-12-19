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
import {
  DayRange,
  DayValue,
} from "@hassanmojab/react-modern-calendar-datepicker";
import { AppointmentType, AppointmentTypeLabel } from "@/constants/enums";
import { cn } from "@/lib/cn";

const paymentOptions: ICustomAutoCompleteOptions<string, boolean>[] = [
  { label: "پرداخت شده", value: true },
  { label: "پرداخت نشده", value: false },
];

const appointmentTypeOptions = Object.entries(AppointmentType)
  .filter(([, value]) => typeof value === "number")
  .map(([, value]) => ({
    label: AppointmentTypeLabel[value as AppointmentType],
    value: value as AppointmentType,
  }));

export const Filter = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const {
    states: {
      isLoading,
      date,
      appointmentType,
      doctor,
      createdDate,
      appointmentDate,
      isPaid,
    },
    actions: {
      setAppointmentType,
      setDate,
      setDoctor,
      setCreatedDate,
      setAppointmentDate,
      setIsPaid,
    },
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
      className="w-full grid sm:grid-cols-2 md:grid-cols-3 gap-2"
    >
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        loading={isLoading}
        label="نوع رزرو"
        selectOption={appointmentTypeOptions}
        value={appointmentType}
        onChange={(o) => setAppointmentType(o ? o : appointmentTypeOptions[0])}
        className=""
      />
      <DatePickerUI
        disabled={isLoading}
        fullWidth
        mode="range"
        value={date}
        onChange={(v) => setDate(v as DayRange)}
        placeholder="بازه نوبت"
      />
      <DatePickerUI
        disabled={isLoading}
        fullWidth
        mode="single"
        value={createdDate}
        onChange={(v) => setCreatedDate(v as DayValue)}
        placeholder="تاریخ ایجاد"
      />
      <DatePickerUI
        disabled={isLoading}
        fullWidth
        mode="single"
        value={appointmentDate}
        onChange={(v) => setAppointmentDate(v as DayValue)}
        placeholder="تاریخ نوبت"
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
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        label="وضعیت پرداخت"
        selectOption={paymentOptions}
        value={isPaid}
        onChange={setIsPaid}
      />

      <div className="flex gap-2">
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
          <ICONS.Refresh
            className={cn("size-5", isLoading && "animate-spin")}
          />
        </ButtonUI>
      </div>
    </form>
  );
};
