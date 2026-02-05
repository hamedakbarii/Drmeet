"use client";

import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import moment from "jalali-moment";

import {
  getParsizTebDoctorAvailableShifts,
  getParsizTebDoctorShiftTimes,
} from "@/modules/doctors/services";
import { cn } from "@/lib/cn";
import { toPersianTimes } from "@/lib/dateTimeHelper";
import { utils } from "@hassanmojab/react-modern-calendar-datepicker";
import { localStorageUtils } from "@/lib/utils/storage";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { OtpAuthModal } from "@/common/ui/otpAuthModal";
import { CalendarUI } from "@/common/ui/calendarUI";

import { ICONS } from "@/constants/icons";
import { ReceiveTurnDataKey } from "@/constants/keys";
import { DayValue } from "@hassanmojab/react-modern-calendar-datepicker";
import { IGetParsizTebDoctorShiftTimesResponse } from "@/modules/doctors/services/models/IGetParsizTebDoctorShiftTimesResponse";
import { FromType } from ".";

interface DateTimeStageProps {
  doctorId: number;
  centerId: number;
  departmentId: number;
  onPrevious: () => void;
  onNext: () => void;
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
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const {
    isPending: isLoadingDoctorReserveTimes,
    onSubmit: getDoctorReserveTimes,
  } = useAbortableCall<IGetParsizTebDoctorShiftTimesResponse[] | null>(
    async ({ signal }) => {
      if (!selectedDay) return null;

      const { year, month, day } = selectedDay;
      const date: string = moment(
        `${year}/${month}/${day}`,
        "jYYYY/jMM/jDD"
      ).format("YYYY-M-D");

      const data = await getParsizTebDoctorShiftTimes(
        {
          CenterId: centerId,
          DepartmentId: departmentId,
          DoctorId: doctorId,
          Date: date,
        },
        {
          signal,
        }
      );

      if (!data) {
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
    (error) => console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS", error)
  );

  const {
    isPending: isLoadingDoctorAvailableShifts,
    onSubmit: getDoctorAvailableShiftTimes,
  } = useAbortableCall<string[] | null>(
    async ({ signal }) => {
      const data = await getParsizTebDoctorAvailableShifts(
        {
          CenterId: centerId,
          DepartmentId: departmentId,
          DoctorId: doctorId,
        },
        {
          signal,
        }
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

      if (formattedDates.length > 0) {
        const [year, month, day] = formattedDates[0]
          .split("-")
          .map((n) => Number(n));
        const selectedDay = {
          year,
          month,
          day,
        };
        setSelectedDay(selectedDay);
      }

      setHighLightedDays(formattedDates);
    },
    (error) =>
      console.log("ERROR_IN_GETTING_DOCTOR_AVAILABLE_SHIFT_TIMES", error)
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
    if (!userInfo) {
      const formValues = getValues();
      localStorageUtils.setItem(ReceiveTurnDataKey, formValues);

      return setIsLoggedIn(false);
    }

    return onNext();
  };

  useEffect(() => {
    getDoctorReserveTimes();
  }, [selectedDay]);

  useEffect(() => {
    getDoctorAvailableShiftTimes();
  }, []);

  const requestTimes = watch("requestTimes");
  const centerDoctorShiftRangeId = watch("centerDoctorShiftRangeId");
  const requestDate = watch("requestDate");

  const isLoading =
    isLoadingDoctorReserveTimes || isLoadingDoctorAvailableShifts;
  const isDisabled =
    requestTimes?.length === 0 || !centerDoctorShiftRangeId || !requestDate;
  const startYear = today.year;
  const endYear = today.year + 2;

  return (
    <div className="relative h-full min-h-[715px] pt-10 flex flex-col items-start gap-10 justify-start w-full">
      {/* Custom Appointment Choosal */}
      <div className="flex items-center gap-2 w-full lg:w-11/12">
        <div className="p-4 border border-gray-300 rounded-md shadow-sm w-full space-y-1 transition-opacity duration-300">
          <p className="text-sm text-gray-500">انتخاب زمان:</p>

          <div className="flex flex-col lg:flex-row justify-center items-center gap-2 py-3">
            <div className="h-full mx-auto lg:w-2/5 2xl:w-1/3">
              <CalendarUI
                minimumDate={today}
                selectorStartingYear={startYear}
                selectorEndingYear={endYear}
                value={selectedDay}
                onChange={(v) => setSelectedDay(v)}
                highLightedDays={highLightedDays}
              />
            </div>
            <hr className="text-gray-300 w-full lg:hidden" />
            <div className="lg:border-r lg:border-r-gray-300 min-h-[400px] w-3/4 relative">
              {isLoading ? (
                <div className="w-full h-full flex items-center justify-center ">
                  <ICONS.Loader className="size-8 animate-spin" />
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-3 gap-2 h-[350px] overflow-y-auto p-3">
                  {parsizTebShifts ? (
                    parsizTebShifts.freeTimes.length > 0 ? (
                      parsizTebShifts.freeTimes.map((t, index) => (
                        <button
                          key={index}
                          disabled={t.reservedBefore}
                          type="button"
                          className={cn(
                            "py-1 px-3 h-fit disabled:bg-primary/10 disabled:text-gray-600 disabled:hover:bg-primary/20 disabled:cursor-default rounded-sm bg-primary/20 text-gray-600 cursor-pointer hover:bg-primary hover:text-gray-50 transition-colors duration-300",
                            requestTimes?.includes(t.time) &&
                              "bg-primary text-gray-50"
                          )}
                          onClick={() => handleTimeClick(t.time)}
                        >
                          {toPersianTimes(t.time)}
                        </button>
                      ))
                    ) : (
                      <p className="col-span-2 sm:col-span-3 md:col-span-5 lg:col-span-3 size-full text-center">
                        پزشک شیفت ندارد
                      </p>
                    )
                  ) : (
                    selectedDay && (
                      <p className="col-span-2 sm:col-span-3 md:col-span-5 lg:col-span-3 size-full text-center">
                        پزشک شیفت ندارد
                      </p>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {!isLoggedIn && (
        <OtpAuthModal
          onCompelete={onNext}
          onClose={() => setIsLoggedIn(true)}
        />
      )}

      <div className="w-full flex justify-end items-center gap-2.5 absolute bottom-0">
        <ButtonUI
          color="primary"
          type="button"
          className="!py-1"
          onClick={onPrevious}
        >
          برگشت
        </ButtonUI>
        <ButtonUI
          color="primary"
          type="button"
          disabled={isDisabled}
          className="!py-1"
          onClick={handleNext}
        >
          بعدی
        </ButtonUI>
      </div>
    </div>
  );
};
