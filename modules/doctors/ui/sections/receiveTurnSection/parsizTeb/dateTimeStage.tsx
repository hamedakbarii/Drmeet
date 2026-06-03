"use client";

import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { Radio } from "@mui/material";
import moment from "jalali-moment";

import {
  getParsizTebDoctorAvailableShifts,
  getParsizTebDoctorShiftTimes,
  getParsizTebDoctorNearestShift,
} from "@/modules/doctors/services";
import { cn } from "@/lib/cn";
import { toPersianTimes } from "@/lib/dateTimeHelper";
import { utils } from "@hassanmojab/react-modern-calendar-datepicker";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { OtpAuthModal } from "@/common/ui/otpAuthModal";
import { CalendarUI } from "@/common/ui/calendarUI";

import { ICONS } from "@/constants/icons";
import { DayValue } from "@hassanmojab/react-modern-calendar-datepicker";
import { IGetParsizTebDoctorShiftTimesResponse } from "@/modules/doctors/services/models/IGetParsizTebDoctorShiftTimesResponse";
import { FromType } from ".";

interface DateTimeStageProps {
  doctorId: number;
  centerId: number;
  onPrevious: () => void;
  onNext: () => void;
  departmentId?: number;
}

enum DateTimePickKind {
  Closest,
  Custom,
}

const today = utils("fa").getToday();

export const DateTimeStage = ({
  doctorId,
  centerId,
  departmentId,
  onNext,
  onPrevious,
}: DateTimeStageProps) => {
  const { setValue, getValues, watch } = useFormContext<FromType>();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [selectedDay, setSelectedDay] = useState<DayValue | null>(null);
  const [parsizTebShifts, setParsizTebShifts] =
    useState<IGetParsizTebDoctorShiftTimesResponse | null>(null);
  const [highLightedDays, setHighLightedDays] = useState<string[]>([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [dateTimePickKind, setDateTimePickKind] = useState<DateTimePickKind>(
    DateTimePickKind.Closest,
  );
  const [nearestShift, setNearestShift] = useState<any>(null);

  // دریافت نزدیک‌ترین شیفت
  const { isPending: isGetNearestShiftLoading, onSubmit: getNearestShift } =
    useAbortableCall(
      async ({ signal }) => {
        const data = await getParsizTebDoctorNearestShift(
          {
            CenterId: centerId,
            DoctorId: doctorId,
            DepartmentId: departmentId,
          },
          {
            signal,
          },
        );
        return data;
      },
      (data) => {
        if (data!) {
          setNearestShift(data);
          // setValue("centerDoctorShiftRangeId", data.centerDoctorShiftRangeId);
          // setValue("requestDate", data.date);
          // setValue("requestTimes", [data.time]);
        }
      },
      (error) => console.log("ERROR_IN_GETTING_NEAREST_SHIFT", error),
    );

  // دریافت شیفت‌های یک تاریخ خاص
  const {
    isPending: isLoadingDoctorReserveTimes,
    onSubmit: getDoctorReserveTimes,
  } = useAbortableCall<IGetParsizTebDoctorShiftTimesResponse[] | null>(
    async ({ signal }) => {
      if (!selectedDay) return null;

      const { year, month, day } = selectedDay;
      const date: string = moment(
        `${year}/${month}/${day}`,
        "jYYYY/jMM/jDD",
      ).format("YYYY-M-D");

      const data = await getParsizTebDoctorShiftTimes(
        {
          CenterId: centerId,
          DoctorId: doctorId,
          Date: date,
          DepartmentId: departmentId,
        },
        { signal },
      );

      if (!data || data.length === 0) {
        setParsizTebShifts(null);
        return null;
      }

      return data;
    },
    (data) => {
      if (!data || data.length === 0) return setParsizTebShifts(null);

      const result = data[0];
      setValue("centerDoctorShiftRangeId", result.centerDoctorShiftRangeId);
      setValue("requestDate", result.date);
      setParsizTebShifts(result);
    },
    (error) => console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS", error),
  );

  // دریافت روزهای دارای شیفت (برای هایلایت تقویم)
  const {
    isPending: isLoadingDoctorAvailableShifts,
    onSubmit: getDoctorAvailableShiftTimes,
  } = useAbortableCall<string[] | null>(
    async ({ signal }) => {
      const data = await getParsizTebDoctorAvailableShifts(
        {
          CenterId: centerId,
          DoctorId: doctorId,
          DepartmentId: departmentId,
        },
        { signal },
      );

      if (!data) {
        setHighLightedDays([]);
        return null;
      }

      return data;
    },
    (data) => {
      if (!data || data.length === 0) return setHighLightedDays([]);

      let formattedDates: string[] = [];
      data.forEach((date) => {
        const formatted = moment(date).locale("fa").format("YYYY-MM-DD");
        formattedDates.push(formatted);
      });

      if (
        formattedDates.length > 0 &&
        dateTimePickKind === DateTimePickKind.Custom
      ) {
        const [year, month, day] = formattedDates[0]
          .split("-")
          .map((n) => Number(n));
        setSelectedDay({ year, month, day });
      }

      setHighLightedDays(formattedDates);
    },
    (error) =>
      console.log("ERROR_IN_GETTING_DOCTOR_AVAILABLE_SHIFT_TIMES", error),
  );

  const handleTimeClick = (time: string) => {
    const requestTimes = getValues("requestTimes");
    if (!requestTimes) return;

    if (requestTimes.includes(time)) {
      const newTimes = requestTimes.filter((t) => t !== time);
      setValue("requestTimes", newTimes);
    } else {
      const newTimes = [...requestTimes, time];
      setValue("requestTimes", newTimes);
    }
  };

  const handleNext = () => {
    if (!userInfo) return setShowLoginModal(true);
    return onNext();
  };

  // بارگذاری داده‌ها بر اساس نوع انتخاب
  useEffect(() => {
    if (dateTimePickKind === DateTimePickKind.Closest) {
      getNearestShift();
    } else {
      getDoctorReserveTimes();
    }
  }, [dateTimePickKind, selectedDay]);

  useEffect(() => {
    if (dateTimePickKind === DateTimePickKind.Custom) {
      getDoctorAvailableShiftTimes();
    }
  }, [centerId, departmentId, dateTimePickKind]);

  const requestTimes = watch("requestTimes");
  const centerDoctorShiftRangeId = watch("centerDoctorShiftRangeId");
  const requestDate = watch("requestDate");

  const isLoading =
    (dateTimePickKind === DateTimePickKind.Closest &&
      isGetNearestShiftLoading) ||
    (dateTimePickKind === DateTimePickKind.Custom &&
      (isLoadingDoctorReserveTimes || isLoadingDoctorAvailableShifts));

  const isDisabled =
    dateTimePickKind === DateTimePickKind.Closest
      ? !nearestShift
      : requestTimes?.length === 0 || !centerDoctorShiftRangeId || !requestDate;

  const startYear = today.year;
  const endYear = today.year + 2;

  useEffect(() => {
    console.log("--setNearestShift:", nearestShift);
  }, [nearestShift]);

  return (
    <div className="relative h-full min-h-[715px] pt-10 flex flex-col items-start gap-10 justify-start w-full">
      {/* نزدیک‌ترین نوبت */}
      <div className="flex items-center gap-2 w-full lg:w-11/12">
        <Radio
          color="primary"
          checked={dateTimePickKind === DateTimePickKind.Closest}
          onChange={() => {
            setValue("requestTimes", []);
            setValue("centerDoctorShiftRangeId", 0);
            setValue("requestDate", "");
            setParsizTebShifts(null);
            setSelectedDay(null);
            setDateTimePickKind(DateTimePickKind.Closest);
          }}
          size="small"
        />

        <div
          className={cn(
            "p-4 min-h-[82px] border border-gray-300 rounded-md shadow-sm w-full space-y-1 transition-opacity duration-300",
            dateTimePickKind !== DateTimePickKind.Closest && "opacity-50",
          )}
        >
          <p className="text-sm text-gray-500">نزدیک‌ترین نوبت خالی:</p>
          {isGetNearestShiftLoading &&
          dateTimePickKind === DateTimePickKind.Closest ? (
            <div className="w-full h-full flex items-center justify-center">
              <ICONS.Loader className="size-5 animate-spin" />
            </div>
          ) : nearestShift ? (
            <p className="font-semibold text-gray-700">
              {moment(nearestShift.date).format("jYYYY/jMM/jDD")} : ساعت{" "}
              {toPersianTimes(nearestShift.time)}
            </p>
          ) : (
            dateTimePickKind === DateTimePickKind.Closest && (
              <p className="w-full text-center text-gray-500">
                پزشک شیفتی ندارد
              </p>
            )
          )}
        </div>
      </div>

      {/* انتخاب زمان دلخواه */}
      <div className="flex items-center gap-2 w-full lg:w-11/12">
        <Radio
          color="primary"
          checked={dateTimePickKind === DateTimePickKind.Custom}
          onChange={() => {
            setValue("requestTimes", []);
            setValue("centerDoctorShiftRangeId", 0);
            setValue("requestDate", "");
            setNearestShift(null);
            setDateTimePickKind(DateTimePickKind.Custom);
          }}
          size="small"
        />

        <div className="p-4 border border-gray-300 rounded-md shadow-sm w-full space-y-1 transition-opacity duration-300 relative">
          <div
            className={cn(
              dateTimePickKind !== DateTimePickKind.Custom &&
                "absolute inset-0 size-full bg-white/50 z-10 cursor-not-allowed rounded-md",
            )}
          />

          <p className="text-sm text-gray-500">انتخاب زمان:</p>

          <div className="flex flex-col lg:flex-row justify-center items-start gap-2 py-3">
            <div className="h-full mx-auto lg:w-2/5 2xl:w-1/3">
              <CalendarUI
                minimumDate={today}
                selectorStartingYear={startYear}
                selectorEndingYear={endYear}
                value={selectedDay}
                onChange={(v) => {
                  if (dateTimePickKind === DateTimePickKind.Custom) {
                    setSelectedDay(v);
                  }
                }}
                highLightedDays={highLightedDays}
              />
            </div>

            <hr className="text-gray-300 w-full lg:hidden" />

            <div className="lg:border-r lg:border-r-gray-300 min-h-[400px] w-full lg:w-3/4 relative">
              {isLoadingDoctorReserveTimes &&
              dateTimePickKind === DateTimePickKind.Custom ? (
                <div className="w-full h-full flex items-center justify-center">
                  <ICONS.Loader className="size-8 animate-spin" />
                </div>
              ) : (
                <div className="w-full flex flex-col">
                  <span className="text-center mb-2">انتخاب زمان</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-3 gap-2 max-h-[400px] overflow-y-auto p-3">
                    {parsizTebShifts ? (
                      parsizTebShifts.freeTimes.length > 0 ? (
                        parsizTebShifts.freeTimes.map((t, index) => (
                          <button
                            key={index}
                            disabled={t.reservedBefore}
                            type="button"
                            className={cn(
                              "py-1 px-3 h-fit disabled:bg-gray-200 disabled:text-gray-600 disabled:cursor-not-allowed rounded-sm bg-primary/20 text-gray-600 cursor-pointer hover:bg-primary hover:text-gray-50 transition-colors duration-300",
                              requestTimes?.includes(t.time) &&
                                "bg-primary text-gray-50",
                            )}
                            onClick={() => handleTimeClick(t.time)}
                          >
                            {toPersianTimes(t.time)}
                          </button>
                        ))
                      ) : (
                        <p className="col-span-full text-center text-gray-500">
                          برای این پزشک در این بخش شیفتی تعریف نشده است
                        </p>
                      )
                    ) : (
                      selectedDay && (
                        <p className="col-span-full text-center text-gray-500">
                          برای این تاریخ شیفتی وجود ندارد
                        </p>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showLoginModal && (
        <OtpAuthModal
          onCompelete={onNext}
          onClose={() => setShowLoginModal(false)}
        />
      )}

      <div className="w-full flex justify-end items-center gap-2.5 absolute bottom-2 left-2 lg:bottom-0 lg:left-0">
        <ButtonUI
          color="primary"
          type="button"
          className="!py-1 !w-28"
          onClick={onPrevious}
        >
          برگشت
        </ButtonUI>
        <ButtonUI
          color="primary"
          type="button"
          disabled={isDisabled}
          className="!py-1 !w-28"
          onClick={handleNext}
        >
          بعدی
        </ButtonUI>
      </div>
    </div>
  );
};
