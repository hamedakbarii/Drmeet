"use client";

import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useCenterDoctorTariffsCtx } from "../../context/centerDoctorTariffs";

import { ICONS } from "@/constants/icons";
import {
  DoctorServiceType,
  DoctorServiceTypeLabel,
  Status,
} from "@/constants/enums";

const doctorServiceTypeOptions = Object.entries(DoctorServiceType)
  .filter(([_, v]) => typeof v === "number")
  .map(([_, v]) => ({
    label: DoctorServiceTypeLabel[v as DoctorServiceType],
    value: v as DoctorServiceType,
  }));

const isAvailableOptions = [
  {
    label: "فعال",
    value: Status.Active,
  },
  {
    label: "غیرفعال",
    value: Status.DeActive,
  },
];

export const Filter = () => {
  const {
    states: { isLoading, isAvailable, doctorServiceType },
    actions: { setDoctorServiceType, setIsAvailable },
    handlers: { getTariffs },
  } = useCenterDoctorTariffsCtx();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getTariffs();
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-start gap-2 sm:max-w-sm"
    >
      <AutocompleteCustom
        disabled={isLoading}
        label="نوع خدمت"
        fullWidth
        selectOption={doctorServiceTypeOptions}
        value={doctorServiceType}
        onChange={setDoctorServiceType}
      />
      <AutocompleteCustom
        disabled={isLoading}
        label="وضعیت"
        fullWidth
        selectOption={isAvailableOptions}
        value={isAvailable}
        onChange={setIsAvailable}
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
