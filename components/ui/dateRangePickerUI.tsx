"use client";

import moment from "jalali-moment";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import DatePicker, {
  DayRange,
  utils,
} from "@hassanmojab/react-modern-calendar-datepicker";

import { ButtonUI } from "./buttonUI";

import { MyReservationQueryKeys } from "@/constants/queryKeys";
import { ICONS } from "@/constants/icons";

import "@hassanmojab/react-modern-calendar-datepicker/lib/DatePicker.css";

interface DateRangePickerUIProps {
  label?: string;
}

const maximumDate = utils("fa").getToday();

export const DateRangePickerUI = memo(({ label }: DateRangePickerUIProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const from = searchParams.get("from")?.split("-");
  const upTo = searchParams.get("upTo")?.split("-");

  const [dayRange, setDayRange] = useState<DayRange>({
    from: null,
    to: null,
  });
  const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);
  const isMounted = useRef(false);

  const handleToday = useCallback(() => {
    const defaultDayRange = {
      from: utils("fa").getToday(),
      to: utils("fa").getToday(),
    };

    setDayRange(defaultDayRange);
  }, []);

  const onClear = useCallback(() => {
    setDayRange({
      from: null,
      to: null,
    });
  }, []);

  useMemo(() => {
    if (!isMounted.current) return;
    timer && clearTimeout(timer);

    const tId = setTimeout(() => {
      const params = new URLSearchParams(searchParams);

      if (dayRange.from && dayRange.to) {
        const { from, to } = dayRange;

        const gerogianFrom = moment
          .from(`${from.year}/${from.month}/${from.day}`, "fa", "YYYY/MM/DD")
          .format("YYYY-MM-DD");
        const gerogianUpto = moment
          .from(`${to.year}/${to.month}/${to.day}`, "fa", "YYYY/MM/DD")
          .format("YYYY-MM-DD");

        params.set(MyReservationQueryKeys.from, gerogianFrom);
        params.set(MyReservationQueryKeys.upTo, gerogianUpto);
      } else {
        params.delete(MyReservationQueryKeys.from);
        params.delete(MyReservationQueryKeys.upTo);
      }

      router.replace(`${pathname}?${params.toString()}`);
    }, 700);

    setTimer(tId);
  }, [dayRange.to]);

  useEffect(() => {
    if (isMounted.current) return;
    isMounted.current = true;

    if (!from || !upTo) return;

    const [fromYear, fromMonth, fromDay] = moment(
      `${from[0]}/${from[1]}/${from[2]}`,
      "YYYY/MM/DD"
    )
      .locale("fa")
      .format("YYYY/MM/DD")
      .split("/");

    const [toYear, toMonth, toDay] = moment(
      `${upTo[0]}/${upTo[1]}/${upTo[2]}`,
      "YYYY/MM/DD"
    )
      .locale("fa")
      .format("YYYY/MM/DD")
      .split("/");

    const result = {
      from: {
        year: +fromYear,
        month: +fromMonth,
        day: +fromDay,
      },
      to: {
        year: +toYear,
        month: +toMonth,
        day: +toDay,
      },
    };

    setDayRange(result);
  }, []);

  return (
    <div className="relative flex flex-col w-full lg:w-fit">
      {label && <label className="mr-1">{label}</label>}
      <DatePicker
        value={dayRange}
        onChange={setDayRange}
        inputPlaceholder="تاریخ مورد نظر را انتخاب کنید"
        maximumDate={maximumDate}
        colorPrimary="#007dfe"
        colorPrimaryLight="#e7f3ff"
        wrapperClassName="relative !z-10"
        inputClassName="!w-full lg:!w-fit !text-start !text-base disabled:cursor-not-allowed outline-none !text-gray-600 rounded  !py-2 !border-gray-300 hover:!border-black focus:!border-gray-400"
        shouldHighlightWeekends
        locale="fa"
        renderFooter={() => (
          <div className="flex items-center justify-center !pb-4 !-mt-5">
            <ButtonUI
              onClick={handleToday}
              className="!bg-primary hover:!bg-primary-dark"
            >
              امروز
            </ButtonUI>
          </div>
        )}
      />
      {dayRange.from && dayRange.to ? (
        <ICONS.Close
          onClick={onClear}
          className="absolute left-1 top-3/5 -translate-y-1/3 z-20 text-rose-600 hover:text-rose-500 cursor-pointer"
        />
      ) : null}
    </div>
  );
});
