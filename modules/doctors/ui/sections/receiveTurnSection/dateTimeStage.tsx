import { z } from "zod";
import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { Radio, Tab, Tabs } from "@mui/material";
import moment from "jalali-moment";

import {
  getDoctorAvailableReserveTimes,
  getDoctorNearestReserveTime,
} from "@/modules/doctors/services";
import { cn } from "@/lib/cn";
import { toPersianTimes, ToShamsiDate } from "@/lib/dateTimeHelper";

import { ButtonUI } from "@/common/ui/buttonUI";
import { CalendarUI } from "@/common/ui/calendarUI";

import { ReceiveTurnSchema } from "@/constants/schemas";
import { WeekDaysLabel } from "@/constants/enums/weekDays";
import { ShiftType } from "@/constants/enums/shiftType";
import { IGetDoctorAvailableReserveTimesResponse } from "@/modules/doctors/services/models/IGetDoctorAvailableReserveTimesResponse";
import { IGetDoctorNearestReserveTimeResponse } from "@/modules/doctors/services/models/IGetDoctorNearestReserveTimeResponse";
import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { ICONS } from "@/constants/icons";
import { DayValue, utils } from "@hassanmojab/react-modern-calendar-datepicker";

interface DateTimeStageProps {
  doctorId: number;
  centerId: number;
  departmentId?: number;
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
  handleNext,
  handlePrevious,
}: DateTimeStageProps) => {
  const { setValue, watch } =
    useFormContext<
      Pick<
        z.infer<typeof ReceiveTurnSchema>,
        ["shiftId", "timeId", "date"][number]
      >
    >();

  const [isLoading, setIsLoading] = useState(false);
  const [doctorShifts, setDoctorShifts] =
    useState<IGetDoctorAvailableReserveTimesResponse | null>(null);
  const [doctorClosestShift, setDoctorClosestShift] =
    useState<IGetDoctorNearestReserveTimeResponse | null>(null);
  const [selectedDay, setSelectedDay] = useState<DayValue | null>(today);
  const [currentTab, setCurrentTab] = useState<ShiftType>(ShiftType.Morning);
  const [dateTimePickKind, setDateTimePickKind] = useState<DateTimePickKind>(
    DateTimePickKind.Closest
  );

  const getDoctorReserveTimes = async () => {
    try {
      if (!selectedDay) return;

      setIsLoading(true);

      const { year, month, day } = selectedDay;
      const date: string = moment(
        `${year}/${month}/${day}`,
        "jYYYY/jMM/jDD"
      ).format("YYYY-M-D");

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
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getNearestReserveTime = async () => {
    try {
      setIsLoading(true);
      if (!departmentId) return;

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

  const handleTimeClick = (tId: number) => {
    if (tId === timeId) return setValue("timeId", 0);

    return setValue("timeId", tId);
  };

  useEffect(() => {
    getShifts();
  }, [dateTimePickKind, selectedDay]);

  const shiftId = watch("shiftId");
  const timeId = watch("timeId");
  const date = watch("date");

  const isDisabled = !!!shiftId || !!!timeId || !!!date;
  const startYear = today.year;
  const endYear = today.year + 2;

  return (
    <div className="relative h-full min-h-[715px] pt-10 flex flex-col items-start gap-10 justify-start w-full">
      {/* Closest Available Appointment */}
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
      {/* Custom Appointment Choosal */}
      <div className="flex items-center gap-2 w-full lg:w-11/12">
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
              ) : doctorShifts ? (
                <>
                  <Tabs
                    value={currentTab}
                    onChange={(e, value) => {
                      if (dateTimePickKind !== DateTimePickKind.Custom) return;
                      setCurrentTab(value);
                      setValue(
                        "shiftId",
                        doctorShifts[+value as ShiftType].shiftId
                      );
                    }}
                    sx={{
                      "& .MuiTabs-indicator": {
                        display: "flex",
                        justifyContent: "center",
                        backgroundColor: "transparent",
                      },
                      "& .MuiTabs-indicatorSpan": {
                        maxWidth: 130,
                        width: "100%",
                        backgroundColor: "#5b61fa",
                      },
                    }}
                    TabIndicatorProps={{
                      children: <span className="MuiTabs-indicatorSpan" />,
                    }}
                    textColor="secondary"
                  >
                    {doctorShifts[ShiftType.Morning] && (
                      <Tab
                        label="صبح"
                        disabled={
                          dateTimePickKind !== DateTimePickKind.Custom ||
                          doctorShifts[ShiftType.Morning].activityStatus ===
                            ShiftActivityStatus.NotActive
                        }
                        value={ShiftType.Morning}
                        className="!w-1/2"
                      />
                    )}
                    {doctorShifts[ShiftType.Afternoon] && (
                      <Tab
                        label="عصر"
                        disabled={
                          dateTimePickKind !== DateTimePickKind.Custom ||
                          doctorShifts[ShiftType.Afternoon].activityStatus ===
                            ShiftActivityStatus.NotActive
                        }
                        value={ShiftType.Afternoon}
                        className="!w-1/2"
                      />
                    )}
                  </Tabs>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-3 gap-2 h-[350px] overflow-y-auto p-3">
                    {doctorShifts[currentTab].turnTimes.map((t) => (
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
                    ))}
                  </div>
                </>
              ) : (
                selectedDay && (
                  <p className="h-full text-center">پزشک شیفت ندارد</p>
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
