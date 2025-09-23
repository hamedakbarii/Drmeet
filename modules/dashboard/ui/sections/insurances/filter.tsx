"use client";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useInsurancesCtx } from "../../context/insurances";

import { ICONS } from "@/constants/icons";
import { Status } from "@/constants/enums/status";
import { cn } from "@/lib/cn";
import { useEffect } from "react";

interface FilterProps {
  className?: string;
  showIsBaseInsuranceFilter?: boolean;
  isSupplementInsurance?: boolean;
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

export const Filter = ({
  showIsBaseInsuranceFilter = true,
  isSupplementInsurance = false,
  className,
}: FilterProps) => {
  const {
    states: { isLoading, title, isBaseInsurance },
    actions: { setTitle, setIsBaseInsurance },
    handlers: { getInsurancesList },
  } = useInsurancesCtx();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getInsurancesList({});
  };

  useEffect(() => {
    if (showIsBaseInsuranceFilter) return;

    if (isSupplementInsurance) setIsBaseInsurance(Status.DeActive);
    else setIsBaseInsurance(Status.Active);
  }, [showIsBaseInsuranceFilter]);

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
      {showIsBaseInsuranceFilter && (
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
