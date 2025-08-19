import { z } from "zod";
import qs from "query-string";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useFormContext } from "react-hook-form";
import { Radio, Tab, Tabs } from "@mui/material";

import {
  getDoctorAvailableReserveTimes,
  getDoctorNearestReserveTime,
} from "@/modules/doctors/services";
import { cn } from "@/lib/cn";
import { toPersianTimes } from "@/lib/dateTimeHelper";

import { ButtonUI } from "@/common/ui/buttonUI";

import { ReceiveTurnStage } from "@/constants/enums/receiveTurnSteps";
import { ReceiveTurnSchema } from "@/constants/schemas";
import { WeekDays, WeekDaysLabel } from "@/constants/enums/weekDays";
import { ShiftType } from "@/constants/enums/shiftType";
import { IGetDoctorAvailableReserveTimesResponse } from "@/modules/doctors/services/models/IGetDoctorAvailableReserveTimesResponse";
import { IGetDoctorNearestReserveTimeResponse } from "@/modules/doctors/services/models/IGetDoctorNearestReserveTimeResponse";
import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { ICONS } from "@/constants/icons";

interface DateTimeStageProps {
  doctorId: string;
}

enum DateTimePickKind {
  Closest,
  Custom,
}

export const DateTimeStage = ({ doctorId }: DateTimeStageProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const { setValue, watch } =
    useFormContext<
      Pick<z.infer<typeof ReceiveTurnSchema>, ["shiftId", "timeId"][number]>
    >();

  const [isLoading, setIsLoading] = useState(false);
  const [doctorShifts, setDoctorShifts] =
    useState<IGetDoctorAvailableReserveTimesResponse | null>(null);
  const [doctorClosestShift, setDoctorClosestShift] =
    useState<IGetDoctorNearestReserveTimeResponse | null>(null);
  const [selectedDay, setSelectedDay] = useState<WeekDays | null>(null);
  const [currentTab, setCurrentTab] = useState<ShiftType>(ShiftType.Morning);
  const [dateTimePickKind, setDateTimePickKind] = useState<DateTimePickKind>(
    DateTimePickKind.Closest
  );

  const getDoctorReserveTimes = async () => {
    try {
      if (selectedDay === null) return;

      setIsLoading(true);

      const data = await getDoctorAvailableReserveTimes({
        DoctorId: doctorId,
        DayOfWeek: selectedDay,
      });
      if (!data) return setDoctorShifts(null);

      setValue("shiftId", data[currentTab].shiftId);
      setValue("timeId", "");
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

      const data = await getDoctorNearestReserveTime({
        DoctorId: doctorId,
      });
      if (!data) return;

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

  const handleNext = () => {
    const url = qs.stringifyUrl({
      url: pathname,
      query: {
        stage: ReceiveTurnStage.Confirmation_Stage,
      },
    });

    router.push(url);
  };

  const handlePrevious = () => {
    const url = qs.stringifyUrl({
      url: pathname,
      query: {
        stage: ReceiveTurnStage.Center_Stage,
      },
    });

    router.push(url);
  };

  useEffect(() => {
    getShifts();
  }, [dateTimePickKind, selectedDay]);

  const shiftId = watch("shiftId");
  const timeId = watch("timeId");
  const isDisabled = !!!shiftId || !!!timeId;

  return (
    <div className="relative h-full pt-10 flex flex-col items-center gap-10 justify-start w-full">
      {/* Closest Available Appointment */}
      <div className="flex items-center gap-2 w-full lg:w-1/2">
        <Radio
          checked={dateTimePickKind === DateTimePickKind.Closest}
          onChange={() => {
            setValue("shiftId", "");
            setValue("timeId", "");
            setSelectedDay(null);
            setDoctorShifts(null);
            setDateTimePickKind(DateTimePickKind.Closest);
          }}
          size="small"
        />

        <div
          className={cn(
            "p-4 border border-gray-300 rounded-md shadow-sm w-full space-y-1 transition-opacity duration-300",
            dateTimePickKind !== DateTimePickKind.Closest &&
              "opacity-50 cursor-default"
          )}
        >
          <p className="text-sm text-gray-500">زودترین زمان نوبت خالی:</p>
          {isLoading && dateTimePickKind === DateTimePickKind.Closest ? (
            <div className="w-full h-full flex items-center justify-center ">
              <ICONS.Loader className="size-8 animate-spin" />
            </div>
          ) : doctorClosestShift ? (
            <p className="font-semibold text-gray-700">
              {doctorClosestShift.isToday
                ? `امروز (${
                    WeekDaysLabel[doctorClosestShift.dayOfWeek]
                  }) : ساعت ${toPersianTimes(doctorClosestShift.startTime)}`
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
      <div className="flex items-center gap-2 w-full lg:w-1/2">
        <Radio
          checked={dateTimePickKind === DateTimePickKind.Custom}
          onChange={() => {
            setValue("shiftId", "");
            setValue("timeId", "");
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
              "flex flex-col lg:flex-row justify-center items-center lg:justify-start lg:items-start gap-2 py-3",
              dateTimePickKind !== DateTimePickKind.Custom && "cursor-default"
            )}
          >
            <div className="h-full w-full lg:max-w-[200px]">
              <div className="h-fit flex flex-wrap gap-2 ">
                {Object.entries(WeekDays)
                  .filter(([, value]) => typeof value === "string")
                  .map(([day]) => (
                    <button
                      key={day}
                      disabled={dateTimePickKind !== DateTimePickKind.Custom}
                      type="button"
                      className={cn(
                        "py-1 px-3 h-fit disabled:bg-blue-100 disabled:text-gray-600 disabled:hover:bg-blue-100 disabled:cursor-default rounded-sm bg-blue-100 text-gray-600 cursor-pointer hover:bg-primary hover:text-gray-50 transition-colors duration-300",
                        +day === selectedDay && "bg-primary text-gray-50"
                      )}
                      onClick={() => setSelectedDay(+day)}
                    >
                      {WeekDaysLabel[+day as WeekDays]}
                    </button>
                  ))}
              </div>
            </div>
            <hr className="text-gray-300 w-full lg:hidden" />
            <div className="lg:border-r lg:border-r-gray-300 min-h-80 w-full relative">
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
                        backgroundColor: "#007dfe ",
                      },
                    }}
                    TabIndicatorProps={{
                      children: <span className="MuiTabs-indicatorSpan" />,
                    }}
                    textColor="primary"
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
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-3 gap-2 h-64 overflow-y-auto p-3">
                    {doctorShifts[currentTab].turnTimes.map((t) => (
                      <button
                        key={t.timeId}
                        disabled={!t.isShiftAvailable}
                        type="button"
                        className={cn(
                          "py-1 px-3 h-fit disabled:bg-blue-50 disabled:text-gray-600 disabled:hover:bg-blue-50 disabled:cursor-default rounded-sm bg-blue-100 text-gray-600 cursor-pointer hover:bg-primary hover:text-gray-50 transition-colors duration-300",
                          t.timeId === timeId && "bg-primary text-gray-50"
                        )}
                        onClick={() => setValue("timeId", t.timeId)}
                      >
                        {toPersianTimes(t.startTime)}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                selectedDay && (
                  <p className="h-full text-center">{`در روز ${WeekDaysLabel[selectedDay]} پزشک شیفت ندارد`}</p>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-2 flex items-center gap-2.5">
        <ButtonUI
          type="button"
          className="!py-1"
          color="primary"
          onClick={handlePrevious}
        >
          برگشت
        </ButtonUI>
        <ButtonUI
          type="button"
          disabled={isDisabled}
          className="!py-1"
          color="primary"
          onClick={handleNext}
        >
          بعدی
        </ButtonUI>
      </div>
    </div>
  );
};
