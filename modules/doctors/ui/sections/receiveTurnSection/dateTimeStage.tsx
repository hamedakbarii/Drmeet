import { z } from "zod";
import { useEffect, useMemo, useState } from "react";
import { useFormContext } from "react-hook-form";
import { Radio } from "@mui/material";
import moment from "jalali-moment";

import {
  getDoctorAvailableReserveTimes,
  getDoctorNearestReserveTime,
  getParsizTebDoctorShiftTimes,
} from "@/modules/doctors/services";
import { cn } from "@/lib/cn";
import { toPersianTimes, ToShamsiDate } from "@/lib/dateTimeHelper";

import { ButtonUI } from "@/common/ui/buttonUI";
import { CalendarUI } from "@/common/ui/calendarUI";

import { ReceiveTurnSchema } from "@/constants/schemas";
import { WeekDaysLabel } from "@/constants/enums/weekDays";
import {
  IShiftTypeLabel,
  ShiftType,
  ShiftTypeLabel,
} from "@/constants/enums/shiftType";
import { IGetDoctorAvailableReserveTimesResponse } from "@/modules/doctors/services/models/IGetDoctorAvailableReserveTimesResponse";
import { IGetDoctorNearestReserveTimeResponse } from "@/modules/doctors/services/models/IGetDoctorNearestReserveTimeResponse";
import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { ICONS } from "@/constants/icons";
import { DayValue, utils } from "@hassanmojab/react-modern-calendar-datepicker";
import { ITabChildren, TabUI } from "@/common/ui/tabUI";
import { IGetParsizTebDoctorShiftTimesResponse } from "@/modules/doctors/services/models/IGetParsizTebDoctorShiftTimesResponse";

interface DateTimeStageProps {
  doctorId: number;
  centerId: number;
  departmentId?: number;
  useParsizTebShifts: boolean;
  handlePrevious: () => void;
  handleNext: () => void;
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
  useParsizTebShifts = false,
  handleNext,
  handlePrevious,
}: DateTimeStageProps) => {
  type ParsizFormSchema = z.infer<ReturnType<typeof ReceiveTurnSchema<true>>>;
  type DefaultFormSchema = z.infer<ReturnType<typeof ReceiveTurnSchema<false>>>;
  const { setValue, getValues, watch } = useFormContext<
    ParsizFormSchema | DefaultFormSchema
  >();

  const [isLoading, setIsLoading] = useState(false);
  const [doctorShifts, setDoctorShifts] =
    useState<IGetDoctorAvailableReserveTimesResponse | null>(null);
  const [doctorClosestShift, setDoctorClosestShift] =
    useState<IGetDoctorNearestReserveTimeResponse | null>(null);
  const [selectedDay, setSelectedDay] = useState<DayValue | null>(today);
  const [currentTab, setCurrentTab] = useState<ShiftType>(ShiftType.Morning);
  const [dateTimePickKind, setDateTimePickKind] = useState<DateTimePickKind>(
    useParsizTebShifts ? DateTimePickKind.Custom : DateTimePickKind.Closest
  );
  const [parsizTebShifts, setParsizTebShifts] =
    useState<IGetParsizTebDoctorShiftTimesResponse | null>(null);

  const getDoctorReserveTimes = async () => {
    try {
      if (!selectedDay) return;

      setIsLoading(true);

      const { year, month, day } = selectedDay;
      const date: string = moment(
        `${year}/${month}/${day}`,
        "jYYYY/jMM/jDD"
      ).format("YYYY-M-D");

      if (useParsizTebShifts) {
        if (!departmentId) return;
        const data = await getParsizTebDoctorShiftTimes({
          CenterId: centerId,
          DepartmentId: departmentId,
          DoctorId: doctorId,
          Date: date,
        });
        if (!data) return setDoctorShifts(null);

        const result = data[0];
        setValue("centerDoctorShiftRangeId", result.centerDoctorShiftRangeId);
        setValue("requestDate", result.date);
        setParsizTebShifts(result);
      } else {
        const data = await getDoctorAvailableReserveTimes({
          DoctorId: doctorId,
          Date: date,
        });

        if (!data) return setDoctorShifts(null);

        const tabs = Object.keys(data);

        if (tabs.length === 0) return;

        const currentTab = +tabs[0] as ShiftType;
        setCurrentTab(currentTab);
        setValue("shiftId", data[currentTab].shiftId);
        setValue("date", data[currentTab].date);
        setValue("timeId", 0);
        setDoctorShifts(data);
      }
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getNearestReserveTime = async () => {
    try {
      setIsLoading(true);

      const data = await getDoctorNearestReserveTime({
        DoctorId: doctorId,
        CenterId: centerId,
        DepartmentId: departmentId,
      });
      if (!data) return;

      setValue("shiftId", data.shiftId);
      setValue("timeId", data.timeId);
      setValue("date", data.date);
      setDoctorClosestShift(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getShifts = () => {
    switch (dateTimePickKind) {
      case DateTimePickKind.Closest:
        return getNearestReserveTime();
      case DateTimePickKind.Custom:
        return getDoctorReserveTimes();
    }
  };

  const handleTimeClick = (time: number | string) => {
    if (typeof time === "string") {
      const requestTimes = getValues("requestTimes");
      if (requestTimes.includes(time)) {
        const newTimes = requestTimes.filter((t) => t !== time);
        setValue("requestTimes", newTimes);
      } else {
        const newTimes = [...requestTimes, time];
        setValue("requestTimes", newTimes);
      }
    } else {
      if (time === timeId) return setValue("timeId", 0);

      return setValue("timeId", time);
    }
  };

  useEffect(() => {
    getShifts();
  }, [dateTimePickKind, selectedDay]);

  const shiftId = watch("shiftId");
  const timeId = watch("timeId");
  const date = watch("date");
  const requestTimes = watch("requestTimes");
  const centerDoctorShiftRangeId = watch("centerDoctorShiftRangeId");
  const requestDate = watch("requestDate");

  const isDisabled = useParsizTebShifts
    ? requestTimes.length === 0 || !centerDoctorShiftRangeId || !requestDate
    : !!!shiftId || !!!timeId || !!!date;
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

  return (
    <div className="relative h-full min-h-[715px] pt-10 flex flex-col items-start gap-10 justify-start w-full">
      {/* Closest Available Appointment */}
      {!useParsizTebShifts && (
        <div className="flex items-center gap-2 w-full lg:w-11/12">
          <Radio
            color="secondary"
            checked={dateTimePickKind === DateTimePickKind.Closest}
            onChange={() => {
              setValue("shiftId", 0);
              setValue("timeId", 0);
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
                "opacity-50 cursor-default"
            )}
          >
            <p className="text-sm text-gray-500">زودترین زمان نوبت خالی:</p>
            {isLoading && dateTimePickKind === DateTimePickKind.Closest ? (
              <div className="w-full h-full flex items-center justify-center ">
                <ICONS.Loader className="size-5 animate-spin" />
              </div>
            ) : doctorClosestShift ? (
              <p className="font-semibold text-gray-700">
                {doctorClosestShift.isToday
                  ? `امروز (${
                      WeekDaysLabel[doctorClosestShift.dayOfWeek]
                    } ${ToShamsiDate(
                      doctorClosestShift.date
                    )}) : ساعت ${toPersianTimes(doctorClosestShift.startTime)}`
                  : `${
                      WeekDaysLabel[doctorClosestShift.dayOfWeek]
                    } : ساعت ${toPersianTimes(doctorClosestShift.startTime)}`}
              </p>
            ) : (
              dateTimePickKind === DateTimePickKind.Closest && (
                <p className="w-full text-center">پزشک شیفتی ندارد</p>
              )
            )}
          </div>
        </div>
      )}
      {/* Custom Appointment Choosal */}
      <div className="flex items-center gap-2 w-full lg:w-11/12">
        {!useParsizTebShifts && (
          <Radio
            color="secondary"
            checked={dateTimePickKind === DateTimePickKind.Custom}
            onChange={() => {
              setValue("shiftId", 0);
              setValue("timeId", 0);
              setDoctorClosestShift(null);
              setDateTimePickKind(DateTimePickKind.Custom);
            }}
            size="small"
          />
        )}

        <div
          className={cn(
            "p-4 border border-gray-300 rounded-md shadow-sm w-full space-y-1 transition-opacity duration-300",
            dateTimePickKind !== DateTimePickKind.Custom &&
              "opacity-50 cursor-default"
          )}
        >
          <p className="text-sm text-gray-500">انتخاب زمان:</p>

          <div
            className={cn(
              "flex flex-col lg:flex-row justify-center items-center gap-2 py-3",
              dateTimePickKind !== DateTimePickKind.Custom && "cursor-default"
            )}
          >
            <div className="h-full mx-auto lg:w-2/5 2xl:w-1/3">
              <CalendarUI
                minimumDate={today}
                selectorStartingYear={startYear}
                selectorEndingYear={endYear}
                value={selectedDay}
                onChange={(v) => setSelectedDay(v)}
              />
            </div>
            <hr className="text-gray-300 w-full lg:hidden" />
            <div className="lg:border-r lg:border-r-gray-300 min-h-[400px] w-3/4 relative">
              {isLoading && dateTimePickKind === DateTimePickKind.Custom ? (
                <div className="w-full h-full flex items-center justify-center ">
                  <ICONS.Loader className="size-8 animate-spin" />
                </div>
              ) : useParsizTebShifts ? (
                parsizTebShifts ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-3 gap-2 h-[350px] overflow-y-auto p-3">
                    {parsizTebShifts.freeTimes.length > 0 ? (
                      parsizTebShifts.freeTimes.map((t, index) => (
                        <button
                          key={index}
                          disabled={t.reservedBefore}
                          type="button"
                          className={cn(
                            "py-1 px-3 h-fit disabled:bg-secondary/10 disabled:text-gray-600 disabled:hover:bg-secondary/20 disabled:cursor-default rounded-sm bg-secondary/20 text-gray-600 cursor-pointer hover:bg-secondary hover:text-gray-50 transition-colors duration-300",
                            requestTimes.includes(t.time) &&
                              "bg-secondary text-gray-50"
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
                    )}
                  </div>
                ) : null
              ) : doctorShifts ? (
                <>
                  <TabUI
                    tabs={tabs}
                    value={currentTab}
                    onChange={(e, value) => {
                      if (dateTimePickKind !== DateTimePickKind.Custom) return;
                      setCurrentTab(value);
                      setValue(
                        "shiftId",
                        doctorShifts[+value as ShiftType].shiftId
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
                            "py-1 px-3 h-fit disabled:bg-secondary/10 disabled:text-gray-600 disabled:hover:bg-secondary/20 disabled:cursor-default rounded-sm bg-secondary/20 text-gray-600 cursor-pointer hover:bg-secondary hover:text-gray-50 transition-colors duration-300",
                            t.timeId === timeId && "bg-secondary text-gray-50"
                          )}
                          onClick={() => handleTimeClick(t.timeId)}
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

      <div className="w-full flex justify-end items-center gap-2.5">
        <ButtonUI
          color="secondary"
          type="button"
          className="!py-1"
          onClick={handlePrevious}
        >
          برگشت
        </ButtonUI>
        <ButtonUI
          color="secondary"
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
