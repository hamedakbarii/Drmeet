"use client";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { useCenterServicesCtx } from "../../context/centerServices";

import { ICONS } from "@/constants/icons";

export const Filter = () => {
  const {
    states: { isLoading, title },
    actions: { setTitle },
    handlers: { getServices },
  } = useCenterServicesCtx();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getServices();
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex items-start gap-2 lg:max-w-xs"
    >
      <TextFieldUI
        label="عنوان"
        fullWidth
        defaultValue={title}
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
