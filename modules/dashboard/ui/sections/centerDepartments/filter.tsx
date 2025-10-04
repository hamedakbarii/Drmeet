"use client";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { useCenterDepartmentsCtx } from "../../context/centerDepartments";

import { ICONS } from "@/constants/icons";

export const Filter = () => {
  const {
    states: { isLoading, title },
    actions: { setTitle },
    handlers: { getCenterDepartmentsList },
  } = useCenterDepartmentsCtx();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getCenterDepartmentsList();
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-start gap-2 sm:max-w-sm"
    >
      <TextFieldUI
        disabled={isLoading}
        label="نام بخش"
        fullWidth
        value={title}
        onChange={(v) => setTitle(v)}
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
