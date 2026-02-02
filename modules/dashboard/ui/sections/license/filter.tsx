"use client";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { statusOptions, useLicenseCtx } from "../../context/license";

import { ICONS } from "@/constants/icons";
import { TextFieldUI } from "@/common/ui/textFieldUI";

export const Filter = () => {
  const {
    states: { isLoading, title, status },
    actions: { setTitle, setStatus },
    handlers: { getLicensesList },
  } = useLicenseCtx();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getLicensesList();
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-center gap-2 lg:max-w-md"
    >
      <TextFieldUI
        disabled={isLoading}
        fullWidth
        label="عنوان"
        value={title}
        onChange={setTitle}
      />
      <AutocompleteCustom
        disabled={isLoading}
        loading={isLoading}
        label="وضعیت"
        selectOption={statusOptions}
        value={status}
        onChange={(o) => setStatus(o ? o : statusOptions[0])}
        className="!w-[280px]"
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
