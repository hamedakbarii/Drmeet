"use client";

import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { useCenterDoctorServicesCtx } from "../../context/centerDoctorServices";

import { ICONS } from "@/constants/icons";
import { Status } from "@/constants/enums";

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

export const Filter = () => {
  const {
    states: { isLoading, title, status },
    actions: { setTitle, setStatus },
    handlers: { getServices },
  } = useCenterDoctorServicesCtx();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    getServices({});
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-start gap-2 sm:max-w-sm"
    >
      <TextFieldUI
        disabled={isLoading}
        label="عنوان"
        fullWidth
        value={title}
        onChange={(v) => setTitle(v)}
      />
      <AutocompleteCustom
        disabled={isLoading}
        label="وضعیت"
        fullWidth
        selectOption={StatusOptions}
        value={StatusOptions.find((o) => o.value === status) || null}
        onChange={(o) => setStatus(o ? o.value : null)}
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
