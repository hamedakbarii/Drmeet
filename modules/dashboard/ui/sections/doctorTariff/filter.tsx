"use client";

import { useState } from "react";

import { getDoctorsSelectList } from "@/modules/doctors/services";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useDoctorTariffsCtx } from "../../context/doctorTariff";

import { ICONS } from "@/constants/icons";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

export const Filter = () => {
  const {
    states: { isLoading, doctorId },
    actions: { setDoctorId },
    handlers: { getTariffs },
  } = useDoctorTariffsCtx();

  const [isFetching, setIsFetching] = useState(false);
  const [doctorsList, setDoctorsList] = useState<ICustomAutoCompleteOptions[]>(
    []
  );

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getTariffs();
  };

  const onSearch = async (name?: string) => {
    try {
      setIsFetching(true);
      const res = await getDoctorsSelectList({ Q: name });
      if (!res || !res.data) return;

      const { list } = res.data;

      const options = list.map((item) => ({
        label: item.fullName,
        value: item.id,
      }));
      setDoctorsList(options);
    } catch (error) {
      console.log("ERROR_IN_SEARCHING_FOR_DOCTOR", error);
    } finally {
      setIsFetching(false);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-start gap-2 sm:max-w-sm"
    >
      <AutocompleteCustom
        label="پزشک"
        fullWidth
        selectOption={doctorsList}
        value={doctorsList.find((o) => o.value === doctorId) || null}
        onChange={(o) => setDoctorId(o ? o.value : "")}
        onSearch={onSearch}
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
