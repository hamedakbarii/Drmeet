"use client";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ICONS } from "@/constants/icons";
import { cn } from "@/lib/cn";

interface FiltersProps {
  loading?: boolean;
  onSearch: () => void;
  onReset: () => void;
  className?: string;
}

const Filters = ({
  loading,
  onSearch,
  onReset,
  className,
}: FiltersProps) => {
  return (
    <div
      className={cn(
        "mx-auto flex w-11/12 flex-col gap-5 rounded-lg border border-gray-300 p-4 lg:w-[25%]",
        className,
      )}
    >
      <div className="flex w-full items-center gap-2">
        <span className="w-24">عنوان :</span>
        <TextFieldUI
          label="جستجو بر اساس عنوان نمونه کار"
          debounced
          queryKey="title"
        />
      </div>

      <div className="flex w-full items-center gap-2">
        <span className="w-24">مرکز :</span>
        <TextFieldUI label="جستجو بر اساس مرکز" debounced queryKey="center" />
      </div>

      <div className="flex w-full items-center gap-2">
        <span className="w-24">پزشک :</span>
        <TextFieldUI label="جستجو بر اساس پزشک" debounced queryKey="doctor" />
      </div>

      <div className="flex items-center justify-center gap-4">
        <ButtonUI
          type="button"
          onClick={onSearch}
          loading={loading}
          className="!w-fit !min-w-fit lg:!h-fit !px-3 !py-[9.5px]"
        >
          <ICONS.Search className="size-5" />
        </ButtonUI>
        <ButtonUI
          type="button"
          color="secondary"
          disabled={loading}
          onClick={onReset}
          className="!w-fit !min-w-fit lg:!h-fit !px-3 !py-[9.5px]"
        >
          <ICONS.Refresh className="size-5" />
        </ButtonUI>
      </div>
    </div>
  );
};

export default Filters;
