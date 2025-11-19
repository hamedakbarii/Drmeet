"use client";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import {
  AutocompleteCustom,
  ICustomAutoCompleteOptions,
} from "@/common/ui/autoCompleteUI";

import { useCenterTypesCtx } from "../../context/centerType";

import { ICONS } from "@/constants/icons";
import { Status } from "@/constants/enums/status";
import {
  CenterOwnershipTypes,
  centerOwnershipTypeOptions,
} from "@/constants/enums/centerOwnershipTypes";

const statusOptions = [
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
    states: { isLoading, title, status, centerType },
    actions: { setTitle, setStatus, setCenterType },
    handlers: { getCenterAcitivyTypeList },
  } = useCenterTypesCtx();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getCenterAcitivyTypeList();
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex flex-col sm:flex-row items-start gap-2 sm:max-w-sm lg:max-w-xl"
    >
      <div className="w-full sm:w-fit flex gap-2">
        <TextFieldUI
          disabled={isLoading}
          label="عنوان"
          fullWidth
          value={title}
          onChange={(v) => setTitle(v)}
        />

        <ButtonUI
          disabled={isLoading}
          type="submit"
          className="sm:!hidden !w-fit lg:!h-fit !bg-secondary disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit"
        >
          {isLoading ? (
            <ICONS.Loader className="size-5 animate-spin" />
          ) : (
            <ICONS.Search className="size-5" />
          )}
        </ButtonUI>
      </div>

      <div className="w-full max-w-xs flex flex-col sm:flex-row gap-2">
        <AutocompleteCustom
          disabled={isLoading}
          fullWidth
          selectOption={centerOwnershipTypeOptions}
          value={
            centerOwnershipTypeOptions.find((o) => o.value === centerType) ||
            null
          }
          onChange={(o) => {
            if (!o) return setCenterType(CenterOwnershipTypes.Clinic);

            return setCenterType(o.value);
          }}
          label="نوع مالکیت"
        />
        <AutocompleteCustom
          disabled={isLoading}
          fullWidth
          selectOption={statusOptions}
          value={statusOptions.find((o) => o.value === status) || null}
          className="!max-w-[140px]"
          onChange={(o) => {
            if (!o) return setStatus(Status.DeActive);

            return setStatus(o.value);
          }}
          label="وضعیت"
        />
      </div>
      <ButtonUI
        disabled={isLoading}
        type="submit"
        className="!hidden sm:!block !w-fit lg:!h-fit !bg-secondary disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit"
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
