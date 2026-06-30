"use client";

import { useEffect, useMemo, useState } from "react";
import { useFormContext } from "react-hook-form";
import { Radio } from "@mui/material";
import moment from "jalali-moment";

import {
  getDoctorAvailableReserveTimes,
  getDoctorAvailableShifts,
  getDoctorNearestReserveTime,
} from "@/modules/doctors/services";
import { cn } from "@/lib/cn";
import { toPersianTimes, ToShamsiDate } from "@/lib/dateTimeHelper";
import { utils } from "@hassanmojab/react-modern-calendar-datepicker";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { OtpAuthModal } from "@/common/ui/otpAuthModal";
import { ButtonUI } from "@/common/ui/buttonUI";
import { CalendarUI } from "@/common/ui/calendarUI";
import { ITabChildren, TabUI } from "@/common/ui/tabUI";

import {
  IShiftTypeLabel,
  ShiftType,
  ShiftTypeLabel,
  WeekDaysLabel,
  ShiftActivityStatus,
} from "@/constants/enums";
import { ICONS } from "@/constants/icons";
import { IGetDoctorNearestReserveTimeResponse } from "@/modules/doctors/services/models/IGetDoctorNearestReserveTimeResponse";
import { IGetDoctorAvailableReserveTimesResponse } from "@/modules/doctors/services/models/IGetDoctorAvailableReserveTimesResponse";
import { DayValue } from "@hassanmojab/react-modern-calendar-datepicker";
import { FromType } from ".";

interface DateTimeStageProps {
  doctorId: number;
  centerId: number;
  onPrevious: () => void;
  onNext: () => void;
  isModal?: boolean;
}

enum DateTimePickKind {
  Closest,
  Custom,
}

const today = utils("fa").getToday();

export const DateTimeStage = ({
  doctorId,
  centerId,
  onNext,
  onPrevious,
  isModal,
}: DateTimeStageProps) => {
  const { setValue, getValues, watch } = useFormContext<FromType>();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [doctorShifts, setDoctorShifts] =
    useState<IGetDoctorAvailableReserveTimesResponse | null>(null);
  const [doctorClosestShift, setDoctorClosestShift] =
    useState<IGetDoctorNearestReserveTimeResponse | null>(null);
  const [selectedDay, setSelectedDay] = useState<DayValue | null>(null);
  const [currentTab, setCurrentTab] = useState<ShiftType>(ShiftType.Morning);
  const [dateTimePickKind, setDateTimePickKind] = useState<DateTimePickKind>(
    DateTimePickKind.Closest,
  );
  const [highLightedDays, setHighLightedDays] = useState<string[]>([]);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const {
    isPending: isDoctorReserveTimesLoading,
    onSubmit: getDoctorReserveTimes,
  } = useAbortableCall<IGetDoctorAvailableReserveTimesResponse | null>(
    async ({ signal }) => {
      if (!selectedDay) return null;

      const { year, month, day } = selectedDay;
      const date: string = moment(
        `${year}/${month}/${day}`,
        "jYYYY/jMM/jDD",
      ).format("YYYY-M-D");

      const data = await getDoctorAvailableReserveTimes(
        {
          DoctorId: doctorId,
          Date: date,
        },
        {
          signal,
        },
      );
      if (!data) {
        setDoctorShifts(null);
        return null;
      }

      return data;
    },
    (data) => {
      if (!data) return setDoctorShifts(null);

      const tabs = Object.keys(data);

      if (tabs.length === 0) return;

      const currentTab = +tabs[0] as ShiftType;
      setCurrentTab(currentTab);
      setValue("shiftId", data[currentTab].shiftId);
      setValue("date", data[currentTab].date);
      setValue("timeId", 0);
      setValue("startTime", "");
      setDoctorShifts(data);
    },
    (error) => console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS", error),
  );

  const {
    isPending: isGetNearestReserveTimeLoading,
    onSubmit: getNearestReserveTime,
  } = useAbortableCall<IGetDoctorNearestReserveTimeResponse | null>(
    async ({ signal }) => {
      const data = await getDoctorNearestReserveTime(
        {
          DoctorId: doctorId,
          CenterId: centerId,
        },
        {
          signal,
        },
      );

      if (!data) {
        setDoctorClosestShift(null);
        return null;
      }

      return data;
    },
    (data) => {
      if (!data) return setDoctorClosestShift(null);

      setValue("shiftId", data.shiftId);
      setValue("timeId", data.timeId);
      setValue("startTime", data.startTime);
      setValue("date", data.date);
      setDoctorClosestShift(data);
    },
    (error) => console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS", error),
  );

  const {
    isPending: isLoadingDoctorAvailableShifts,
    onSubmit: getDoctorAvailableShiftTimes,
  } = useAbortableCall<string[] | null>(
    async ({ signal }) => {
      const data = await getDoctorAvailableShifts(
        {
          CenterId: centerId,
          DoctorId: doctorId,
        },
        {
          signal,
        },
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
      console.log("ERROR_IN_GETTING_DOCTOR_AVAILABLE_SHIFT_TIMES", error),
  );

  const getShifts = () => {
    switch (dateTimePickKind) {
      case DateTimePickKind.Closest:
        return getNearestReserveTime();
      case DateTimePickKind.Custom:
        return getDoctorReserveTimes();
    }
  };

  const handleTimeClick = (time: number, startTime: string) => {
    if (time === timeId) {
      setValue("startTime", "");
      return setValue("timeId", 0);
    }

    setValue("startTime", startTime);
    return setValue("timeId", time);
  };

  const handleNext = () => {
    if (!userInfo) return setShowLoginModal(true);

    return onNext();
  };

  useEffect(() => {
    getShifts();
  }, [dateTimePickKind, selectedDay]);

  useEffect(() => {
    getDoctorAvailableShiftTimes();
  }, []);

  const shiftId = watch("shiftId");
  const timeId = watch("timeId");
  const date = watch("date");

  const isDisabled = !!!shiftId || !!!timeId || !!!date;
  const startYear = today.year;
  const endYear = today.year + 2;

  const tabs: ITabChildren<IShiftTypeLabel, ShiftType>[] = useMemo(() => {
    const result: ITabChildren<IShiftTypeLabel, ShiftType>[] = [];

    if (!doctorShifts) return result;

    if (doctorShifts[ShiftType.Morning]) {
      result.push({
        label: ShiftTypeLabel[ShiftType.Morning],
        value: ShiftType.Morning,
        disabled:
          dateTimePickKind !== DateTimePickKind.Custom ||
          doctorShifts[ShiftType.Morning].activityStatus ===
            ShiftActivityStatus.NotActive,
        className: "!w-1/2",
      });
    }
    if (doctorShifts[ShiftType.Afternoon]) {
      result.push({
        label: ShiftTypeLabel[ShiftType.Afternoon],
        value: ShiftType.Afternoon,
        disabled:
          dateTimePickKind !== DateTimePickKind.Custom ||
          doctorShifts[ShiftType.Afternoon].activityStatus ===
            ShiftActivityStatus.NotActive,
        className: "!w-1/2",
      });
    }

    return result;
  }, [doctorShifts]);

  if (isModal) {
    return (
      <div
        className={`relative h-[600px] pt-10 flex flex-col items-start gap-10 justify-start w-full`}
      >
        <div className="flex">
          {/* Closest Appointment Section */}
          <div className="flex items-center gap-2 w-full lg:w-11/12">
            <Radio
              color="primary"
              checked={dateTimePickKind === DateTimePickKind.Closest}
              onChange={() => {
                setValue("shiftId", 0);
                setValue("timeId", 0);
                setValue("startTime", "");
                setSelectedDay(null);
                setDoctorShifts(null);
                setDateTimePickKind(DateTimePickKind.Closest);
              }}
              size="small"
            />

            <div
              className={cn(
                "p-4 min-h-[82px] border border-gray-300 rounded-md shadow-sm w-full space-y-1 transition-opacity duration-300",
                dateTimePickKind !== DateTimePickKind.Closest &&
                  "opacity-50 cursor-default",
              )}
            >
              <p className="text-sm text-gray-500">نزدیک‌‌‌‌ترین نوبت خالی:</p>
              {isGetNearestReserveTimeLoading &&
              isLoadingDoctorAvailableShifts &&
              dateTimePickKind === DateTimePickKind.Closest ? (
                <div className="w-full h-full flex items-center justify-center ">
                  <ICONS.Loader className="size-5 animate-spin" />
                </div>
              ) : doctorClosestShift ? (
                <p className="font-semibold text-gray-700">
                  {doctorClosestShift.isToday
                    ? `امروز (${
                        WeekDaysLabel[doctorClosestShift.dayOfWeek]
                      } ${ToShamsiDate(
                        doctorClosestShift.date,
                      )}) : ساعت ${toPersianTimes(doctorClosestShift.startTime)}`
                    : `${
                        WeekDaysLabel[doctorClosestShift.dayOfWeek]
                      } (${ToShamsiDate(
                        doctorClosestShift.date,
                      )}) : ساعت ${toPersianTimes(doctorClosestShift.startTime)}`}
                </p>
              ) : (
                dateTimePickKind === DateTimePickKind.Closest && (
                  <p className="w-full text-center">پزشک شیفتی ندارد</p>
                )
              )}
            </div>
          </div>
          {/* Custom Appointment Section */}
          <div className="flex items-center gap-2 w-full lg:w-11/12">
            <Radio
              color="primary"
              checked={dateTimePickKind === DateTimePickKind.Custom}
              onChange={() => {
                setValue("shiftId", 0);
                setValue("timeId", 0);
                setValue("startTime", "");
                setDoctorClosestShift(null);
                setDateTimePickKind(DateTimePickKind.Custom);
              }}
              size="small"
            />

            <div className="p-4 border border-gray-300 rounded-md shadow-sm w-full space-y-1 transition-opacity duration-300 relative">
              <div
                className={cn(
                  "hidden",
                  dateTimePickKind !== DateTimePickKind.Custom &&
                    "block absolute inset-0 size-full bg-white z-10 opacity-50 cursor-default",
                )}
              />
              <p className="text-sm text-gray-500">انتخاب زمان:</p>

              <div
                className={cn(
                  "flex flex-col lg:flex-row justify-center items-center gap-2 py-3",
                  dateTimePickKind !== DateTimePickKind.Custom &&
                    "cursor-default",
                )}
              >
                <div className="h-full mx-auto lg:w-2/5 2xl:w-1/3 z-0">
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
                  {isDoctorReserveTimesLoading &&
                  isLoadingDoctorAvailableShifts &&
                  dateTimePickKind === DateTimePickKind.Custom ? (
                    <div className="w-full h-full flex items-center justify-center ">
                      <ICONS.Loader className="size-8 animate-spin" />
                    </div>
                  ) : doctorShifts ? (
                    <>
                      <TabUI
                        tabs={tabs}
                        value={currentTab}
                        onChange={(e, value) => {
                          if (dateTimePickKind !== DateTimePickKind.Custom)
                            return;
                          setCurrentTab(value);
                          setValue(
                            "shiftId",
                            doctorShifts[+value as ShiftType].shiftId,
                          );
                        }}
                      />
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-3 gap-2 h-[350px] overflow-y-auto p-3">
                        {doctorShifts[currentTab].turnTimes.length > 0 ? (
                          doctorShifts[currentTab].turnTimes.map((t, index) => (
                            <button
                              key={t.timeId}
                              disabled={!t.isShiftAvailable}
                              type="button"
                              className={cn(
                                "py-1 px-3 h-fit disabled:bg-gray-200 disabled:text-gray-600 disabled:cursor-not-allowed disabled:hover:bg-gray-200 rounded-sm bg-primary/20 text-gray-600 cursor-pointer hover:bg-primary hover:text-gray-50 transition-colors duration-300",
                                t.timeId === timeId &&
                                  "bg-primary text-gray-50",
                              )}
                              onClick={() =>
                                handleTimeClick(t.timeId, t.startTime)
                              }
                            >
                              {toPersianTimes(t.startTime)}
                            </button>
                          ))
                        ) : (
                          <p className="col-span-2 sm:col-span-3 md:col-span-5 lg:col-span-3 size-full text-center">
                            پزشک شیفت ندارد
                          </p>
                        )}
                      </div>
                    </>
                  ) : (
                    selectedDay && (
                      <p className="size-full text-center">پزشک شیفت ندارد</p>
                    )
                  )}
                </div>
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

        <div className="w-full flex justify-center items-center gap-2.5">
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
  } else {
    return (
      <div
        className={`relative h-full min-h-[715px] pt-10 flex flex-col items-start gap-10 justify-start w-full`}
      >
        {/* Closest Appointment Section */}
        <div className="flex items-center gap-2 w-full lg:w-11/12">
          <Radio
            color="primary"
            checked={dateTimePickKind === DateTimePickKind.Closest}
            onChange={() => {
              setValue("shiftId", 0);
              setValue("timeId", 0);
              setValue("startTime", "");
              setSelectedDay(null);
              setDoctorShifts(null);
              setDateTimePickKind(DateTimePickKind.Closest);
            }}
            size="small"
          />

          <div
            className={cn(
              "p-4 min-h-[82px] border border-gray-300 rounded-md shadow-sm w-full space-y-1 transition-opacity duration-300",
              dateTimePickKind !== DateTimePickKind.Closest &&
                "opacity-50 cursor-default",
            )}
          >
            <p className="text-sm text-gray-500">نزدیک‌‌‌‌ترین نوبت خالی:</p>
            {isGetNearestReserveTimeLoading &&
            isLoadingDoctorAvailableShifts &&
            dateTimePickKind === DateTimePickKind.Closest ? (
              <div className="w-full h-full flex items-center justify-center ">
                <ICONS.Loader className="size-5 animate-spin" />
              </div>
            ) : doctorClosestShift ? (
              <p className="font-semibold text-gray-700">
                {doctorClosestShift.isToday
                  ? `امروز (${
                      WeekDaysLabel[doctorClosestShift.dayOfWeek]
                    } ${ToShamsiDate(
                      doctorClosestShift.date,
                    )}) : ساعت ${toPersianTimes(doctorClosestShift.startTime)}`
                  : `${
                      WeekDaysLabel[doctorClosestShift.dayOfWeek]
                    } (${ToShamsiDate(
                      doctorClosestShift.date,
                    )}) : ساعت ${toPersianTimes(doctorClosestShift.startTime)}`}
              </p>
            ) : (
              dateTimePickKind === DateTimePickKind.Closest && (
                <p className="w-full text-center">پزشک شیفتی ندارد</p>
              )
            )}
          </div>
        </div>
        {/* Custom Appointment Section */}
        <div className="flex items-center gap-2 w-full lg:w-11/12">
          <Radio
            color="primary"
            checked={dateTimePickKind === DateTimePickKind.Custom}
            onChange={() => {
              setValue("shiftId", 0);
              setValue("timeId", 0);
              setValue("startTime", "");
              setDoctorClosestShift(null);
              setDateTimePickKind(DateTimePickKind.Custom);
            }}
            size="small"
          />

          <div className="p-4 border border-gray-300 rounded-md shadow-sm w-full space-y-1 transition-opacity duration-300 relative">
            <div
              className={cn(
                "hidden",
                dateTimePickKind !== DateTimePickKind.Custom &&
                  "block absolute inset-0 size-full bg-white z-10 opacity-50 cursor-default",
              )}
            />
            <p className="text-sm text-gray-500">انتخاب زمان:</p>

            <div
              className={cn(
                "flex flex-col lg:flex-row justify-center items-center gap-2 py-3",
                dateTimePickKind !== DateTimePickKind.Custom &&
                  "cursor-default",
              )}
            >
              <div className="h-full mx-auto lg:w-2/5 2xl:w-1/3 z-0">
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
                {isDoctorReserveTimesLoading &&
                isLoadingDoctorAvailableShifts &&
                dateTimePickKind === DateTimePickKind.Custom ? (
                  <div className="w-full h-full flex items-center justify-center ">
                    <ICONS.Loader className="size-8 animate-spin" />
                  </div>
                ) : doctorShifts ? (
                  <>
                    <TabUI
                      tabs={tabs}
                      value={currentTab}
                      onChange={(e, value) => {
                        if (dateTimePickKind !== DateTimePickKind.Custom)
                          return;
                        setCurrentTab(value);
                        setValue(
                          "shiftId",
                          doctorShifts[+value as ShiftType].shiftId,
                        );
                      }}
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-3 gap-2 h-[350px] overflow-y-auto p-3">
                      {doctorShifts[currentTab].turnTimes.length > 0 ? (
                        doctorShifts[currentTab].turnTimes.map((t, index) => (
                          <button
                            key={t.timeId}
                            disabled={!t.isShiftAvailable}
                            type="button"
                            className={cn(
                              "py-1 px-3 h-fit disabled:bg-gray-200 disabled:text-gray-600 disabled:cursor-not-allowed disabled:hover:bg-gray-200 rounded-sm bg-primary/20 text-gray-600 cursor-pointer hover:bg-primary hover:text-gray-50 transition-colors duration-300",
                              t.timeId === timeId && "bg-primary text-gray-50",
                            )}
                            onClick={() =>
                              handleTimeClick(t.timeId, t.startTime)
                            }
                          >
                            {toPersianTimes(t.startTime)}
                          </button>
                        ))
                      ) : (
                        <p className="col-span-2 sm:col-span-3 md:col-span-5 lg:col-span-3 size-full text-center">
                          پزشک شیفت ندارد
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  selectedDay && (
                    <p className="size-full text-center">پزشک شیفت ندارد</p>
                  )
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

        <div className="w-full flex justify-center items-center gap-2.5">
          <ButtonUI
            color="primary"
            type="button"
            className="!py-1 !w-28 !bg-primary"
            onClick={onPrevious}
          >
            برگشت
          </ButtonUI>
          <ButtonUI
            color="primary"
            type="button"
            disabled={isDisabled}
            className="!py-1 !w-28 !bg-primary"
            onClick={handleNext}
          >
            بعدی
          </ButtonUI>
        </div>
      </div>
    );
  }
};
