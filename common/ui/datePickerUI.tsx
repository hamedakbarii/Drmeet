"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import moment from "jalali-moment";
import { IconButton } from "@mui/material";

import DatePicker, {
  utils,
  Day,
  DayRange,
  DayValue,
} from "@hassanmojab/react-modern-calendar-datepicker";

import { cn } from "@/lib/cn";
import { toPersianDigits } from "@/lib/dateTimeHelper";

import { TextFieldUI } from "./textFieldUI";
import { ButtonUI } from "./buttonUI";

import { ICONS } from "@/constants/icons";
import "@hassanmojab/react-modern-calendar-datepicker/lib/DatePicker.css";

export type PickerValue = {
  single: DayValue;
  multiple: Day[];
  range: DayRange;
};
export type PickerMode = keyof PickerValue;

// TODO: extend the defaultProps
export interface DateRangePickerUIProps {
  value?: PickerValue[PickerMode];
  mode: PickerMode;
  onChange?: (value: PickerValue[PickerMode]) => void;
  maximumDate?: Day;
  updateUrl?: boolean;
  queryKeys?: {
    from: string;
    upTo: string;
  };
  minimummDate?: Day;
  fullWidth?: boolean;
  placeholder?: string | null;
  disabled?: boolean;
}

export const DatePickerUI = memo(
  ({
    value,
    onChange,
    maximumDate,
    minimummDate,
    updateUrl,
    queryKeys,
    mode,
    fullWidth,
    placeholder = "تاریخ",
    disabled,
  }: DateRangePickerUIProps) => {
    const isComponentUsedInCorrectWay =
      (!!updateUrl && !!queryKeys) ||
      (value !== undefined && onChange !== undefined);

    const generateDefaultValue = () => {
      switch (mode) {
        case "multiple":
          return [];
        case "range":
          return {
            from: null,
            to: null,
          };
        case "single":
          return null;
      }
    };

    const [selectedValue, setSelectedValue] = useState<PickerValue[PickerMode]>(
      value ?? generateDefaultValue()
    );
    const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);
    const isMounted = useRef(false);

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const handleToday = useCallback(() => {
      if (mode === "single") {
        setSelectedValue(utils("fa").getToday());
      } else if (mode === "range") {
        const today = utils("fa").getToday();
        setSelectedValue({ from: today, to: today });
      }
    }, [mode]);

    const onClear = useCallback(() => {
      if (mode === "single") setSelectedValue(null);
      else if (mode === "multiple") setSelectedValue([]);
      else setSelectedValue({ from: null, to: null });
    }, [mode]);

    useEffect(() => {
      if (!isMounted.current) {
        isMounted.current = true;
        return;
      }

      timer && clearTimeout(timer);

      const tId = setTimeout(() => {
        if (onChange) onChange(selectedValue);

        if (
          updateUrl &&
          queryKeys &&
          router &&
          pathname &&
          searchParams &&
          mode === "range"
        ) {
          const params = new URLSearchParams(searchParams.toString());
          const range = selectedValue as DayRange;

          if (range.from && range.to) {
            const fromStr = moment
              .from(
                `${range.from.year}/${range.from.month}/${range.from.day}`,
                "fa",
                "YYYY/MM/DD"
              )
              .format("YYYY-MM-DD");

            const toStr = moment
              .from(
                `${range.to.year}/${range.to.month}/${range.to.day}`,
                "fa",
                "YYYY/MM/DD"
              )
              .format("YYYY-MM-DD");

            params.set(queryKeys.from, fromStr);
            params.set(queryKeys.upTo, toStr);
          } else {
            params.delete(queryKeys.from);
            params.delete(queryKeys.upTo);
          }

          router.replace(`${pathname}?${params.toString()}`);
        }
      }, 500);

      setTimer(tId);
    }, [selectedValue]);

    const showClear =
      (mode === "single" && selectedValue !== null) ||
      (mode === "range" &&
        (selectedValue as DayRange)?.from &&
        (selectedValue as DayRange)?.to) ||
      (mode === "multiple" && (selectedValue as Day[])?.length > 0);

    if (!isComponentUsedInCorrectWay)
      console.warn("DateRangePickerUI is being in the wrong order!");

    useEffect(() => {
      setSelectedValue(value);
    }, [value]);

    return (
      <div
        className={cn(
          "relative flex flex-col h-fit",
          fullWidth ? "w-full" : "w-full lg:w-fit"
        )}
      >
        {mode === "single" && (
          <DatePicker
            value={selectedValue as DayValue}
            onChange={(val) => setSelectedValue(val)}
            locale="fa"
            maximumDate={maximumDate}
            inputPlaceholder={placeholder || ""}
            colorPrimary="#5b61fa"
            colorPrimaryLight="#e7f3ff"
            wrapperClassName="relative !z-10"
            inputClassName="!w-full !text-start !bg-transparent !text-base disabled:cursor-not-allowed outline-none !text-gray-600 rounded !py-2 !border-gray-400/70 placeholder:!text-gray-500 hover:!border-black focus:!border-gray-400"
            minimumDate={minimummDate}
            shouldHighlightWeekends
            renderInput={(props) => {
              const range = selectedValue as DayValue;
              const formattedValue = range
                ? `${toPersianDigits(range.year).toString()}/${toPersianDigits(
                    range.month
                  ).toString()}/${toPersianDigits(range.day).toString()}`
                : "";

              return (
                // @ts-ignore
                <TextFieldUI
                  {...props}
                  disabled={disabled}
                  label={placeholder || ""}
                  value={formattedValue}
                  slotProps={{
                    input: {
                      autoComplete: "off",
                    },
                    inputLabel: {
                      shrink: !!range,
                    },
                  }}
                />
              );
            }}
            renderFooter={() => (
              <div className="flex items-center justify-center !pb-4 !-mt-5">
                <ButtonUI onClick={handleToday} className="!bg-primary">
                  امروز
                </ButtonUI>
              </div>
            )}
          />
        )}

        {mode === "range" && (
          <DatePicker
            value={selectedValue as DayRange}
            onChange={(val) => setSelectedValue(val)}
            locale="fa"
            maximumDate={maximumDate}
            inputPlaceholder={placeholder || ""}
            colorPrimary="#5b61fa"
            colorPrimaryLight="#e7f3ff"
            wrapperClassName="relative !z-20"
            inputClassName="!w-full !bg-transparent !text-base disabled:cursor-not-allowed outline-none !text-gray-600 rounded !py-2 !border-gray-400/70 placeholder:!text-gray-500 hover:!border-black focus:!border-gray-400"
            minimumDate={minimummDate}
            shouldHighlightWeekends
            renderInput={(props) => {
              const range = selectedValue as DayRange;
              const formattedValue =
                range?.from && range?.to
                  ? `${toPersianDigits(range.from.year)}/${toPersianDigits(
                      range.from.month
                    )}/${toPersianDigits(range.from.day)} - ${toPersianDigits(
                      range.to.year
                    )}/${toPersianDigits(range.to.month)}/${toPersianDigits(
                      range.to.day
                    )}`
                  : "";

              return (
                // @ts-ignore
                <TextFieldUI
                  {...props}
                  disabled={disabled}
                  label={placeholder || ""}
                  value={formattedValue}
                  slotProps={{
                    input: {
                      autoComplete: "off",
                    },
                    inputLabel: {
                      shrink: range.from && range.to,
                    },
                  }}
                />
              );
            }}
            renderFooter={() => (
              <div className="flex items-center justify-center !pb-4 !-mt-5">
                <ButtonUI onClick={handleToday} className="!bg-primary">
                  امروز
                </ButtonUI>
              </div>
            )}
          />
        )}

        {mode === "multiple" && (
          <DatePicker
            value={selectedValue as Day[]}
            onChange={(val) => setSelectedValue(val)}
            locale="fa"
            minimumDate={minimummDate}
            maximumDate={maximumDate}
            inputPlaceholder={placeholder || ""}
            colorPrimary="#5b61fa"
            colorPrimaryLight="#e7f3ff"
            wrapperClassName="relative !z-10"
            inputClassName="!w-full !text-start !bg-transparent !text-base disabled:cursor-not-allowed outline-none !text-gray-600 rounded !py-2 !border-gray-400/70 placeholder:!text-gray-500 hover:!border-black focus"
            shouldHighlightWeekends
            renderInput={(props) => {
              const range = selectedValue as DayValue;
              const formattedValue = range
                ? `${toPersianDigits(range.year).toString()}-${toPersianDigits(
                    range.month
                  ).toString()}-${toPersianDigits(range.day).toString()}`
                : "";

              return (
                // @ts-ignore
                <TextFieldUI
                  {...props}
                  disabled={disabled}
                  label={placeholder || ""}
                  value={formattedValue}
                  slotProps={{
                    input: {
                      autoComplete: "off",
                    },
                    inputLabel: {
                      shrink: !!range,
                    },
                  }}
                />
              );
            }}
          />
        )}
        {showClear && (
          <IconButton
            disabled={disabled}
            onClick={onClear}
            className="!absolute !left-1 !top-1/2 !p-1.5 !-translate-y-1/2 !z-20 !cursor-pointer"
          >
            <ICONS.Close className="size-4.5 text-slate-500" />
          </IconButton>
        )}
      </div>
    );
  }
);
