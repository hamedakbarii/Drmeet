"use client";

import { useState } from "react";

import { getDoctorsSelectList } from "@/modules/doctors/services";
import { getPatientSelectList } from "@/common/services";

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

const appointmentTypeOptions = Object.entries(AppointmentType)
  .filter(([, value]) => typeof value === "number")
  .map(([, value]) => ({
    label: AppointmentTypeLabel[value as AppointmentType],
    value: value as AppointmentType,
  }));

export const Filter = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const {
    states: { isLoading, date, appointmentType, doctor, patient },
    actions: { setAppointmentType, setDate, setDoctor, setPatient },
    handlers: { getAppointments },
  } = useAppointmentsCtx();

  const [doctorOptions, setDoctorOptions] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);
  const [patientOptions, setPatientOptions] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);

  const loadDoctorOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    if (!userInfo) return;

    const data = await getDoctorsSelectList(
      {
        Q: params.searchedValue,
        PatientId: userInfo.user.personalInfo.customId,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal }
    );
    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.fullName,
      value: d.id,
      picture: d.picture?.startsWith("/") ? d.picture : null,
    }));

    setDoctorOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
    );

    return data;
  };

  const loadPatientOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    if (!userInfo) return;

    const data = await getPatientSelectList(
      {
        Q: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal }
    );
    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: `${d.firstName} ${d.lastName}`,
      value: d.id,
      picture: d.picture?.startsWith("/") ? d.picture : null,
    }));

    setPatientOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
    );

    return data;
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    getAppointments();
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex flex-wrap md:flex-nowrap items-start gap-2 md:max-w-full lg:max-w-5/6 2xl:max-w-1/2"
    >
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        loading={isLoading}
        label="نوع رزرو"
        selectOption={appointmentTypeOptions}
        value={appointmentType}
        onChange={(o) => setAppointmentType(o ? o : appointmentTypeOptions[0])}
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
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        loading={isLoading}
        label="بیمار"
        selectOption={patientOptions}
        value={patient}
        onChange={setPatient}
        onLoadMore={loadPatientOptions}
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
