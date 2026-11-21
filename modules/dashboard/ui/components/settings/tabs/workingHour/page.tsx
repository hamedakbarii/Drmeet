"use client";

import { SubmitButtons } from "@/common/ui/submitButtons";
import { Controller, useForm, useFieldArray } from "react-hook-form";
import {
  AddCenterWorkingHours,
  GetCenterWorkingHoursByCenter,
  RemoveCenterWorkingHours,
  UpdateCenterWorkingHours,
} from "./service";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Checkbox } from "@mui/material";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import {
  IAddWorkingHourItem,
  IFormData,
  IProps,
  IUpdateWorkingHourItem,
  IWorkingHour,
} from "./types";

const DAYS_OF_WEEK = [
  { value: 0, label: "شنبه" },
  { value: 1, label: "یکشنبه" },
  { value: 2, label: "دوشنبه" },
  { value: 3, label: "سه شنبه" },
  { value: 4, label: "چهارشنبه" },
  { value: 5, label: "پنجشنبه" },
  { value: 6, label: "جمعه" },
];

const DAY_NAMES = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه شنبه",
  "چهارشنبه",
  "پنج شنبه",
  "جمعه",
];

const getDayValueFromName = (dayName: string): number => {
  const normalized = dayName.replace(/\s/g, "").replace(/ی/g, "ي");
  const index = DAY_NAMES.findIndex(
    (name) => name.replace(/\s/g, "").replace(/ی/g, "ي") === normalized,
  );
  return index === -1 ? 0 : index;
};

// API times use the OpenAPI "time" format (HH:mm:ss).
const normalizeTime = (value: unknown): string => {
  if (!value) return "09:00:00";

  const raw = String(value).trim();
  if (!raw.includes("AM") && !raw.includes("PM")) {
    const [hours = "09", minutes = "00"] = raw.split(":");
    return `${hours.padStart(2, "0")}:${minutes.padStart(2, "0")}:00`;
  }

  const [time, modifier] = raw.split(" ");
  const [hours, minutes = "00"] = time.split(":");
  let hoursNum = parseInt(hours, 10);

  if (modifier === "PM" && hoursNum < 12) hoursNum += 12;
  if (modifier === "AM" && hoursNum === 12) hoursNum = 0;

  return `${hoursNum.toString().padStart(2, "0")}:${minutes}:00`;
};

const formatTimeForInput = (value: string): string => {
  if (!value) return "09:00";
  return value.substring(0, 5);
};

const formatTimeForAPI = (value: string): string | null => {
  if (!value) return null;
  return `${value.substring(0, 5)}:00`;
};

const WorkingHour = ({ centerId, onClose }: IProps) => {
  const { handleSubmit, control, setValue, getValues } = useForm<IFormData>({
    defaultValues: {
      workingHours: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "workingHours",
  });

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [expandedDays, setExpandedDays] = useState<number[]>([]);
  const [isUnset, setIsUnset] = useState(false);
  const [removedIds, setRemovedIds] = useState<number[]>([]);
  const [serverIds, setServerIds] = useState<number[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await GetCenterWorkingHoursByCenter(centerId);

        const rawList =
          (Array.isArray(res) && res) ||
          (Array.isArray(res?.data) && res.data) ||
          (Array.isArray(res?.data?.data) && res.data.data) ||
          (Array.isArray(res?.data?.data?.list) && res.data.data.list) ||
          (Array.isArray(res?.list) && res.list) ||
          [];

        const formattedData: IWorkingHour[] = rawList.map((item: any) => {
          const rawDay =
            item.dayOfWeek ?? item.DayOfWeek ?? item.days ?? item.Days ?? 0;

          return {
            id: item.id ?? item.Id ?? undefined,
            centerId: item.centerId ?? item.CenterId ?? centerId,
            dayOfWeek:
              typeof rawDay === "string" ? getDayValueFromName(rawDay) : rawDay,
            startTime: normalizeTime(item.startTime ?? item.StartTime),
            endTime: normalizeTime(item.endTime ?? item.EndTime),
            isClosed: item.isClosed ?? item.IsClosed ?? false,
            isOpen24Hours:
              item.isOpen24Hours ?? item.IsOpen24Hours ?? false,
          };
        });

        setValue("workingHours", formattedData);
        setIsUnset(formattedData.length === 0);
        setRemovedIds([]);
        setServerIds(
          formattedData
            .map((item) => item.id)
            .filter((id): id is number => !!id),
        );
        setExpandedDays(
          Array.from(new Set(formattedData.map((item) => item.dayOfWeek))),
        );
      } catch (error) {
        console.error("Error fetching working hours:", error);
        setIsUnset(true);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [centerId, setValue]);

  const toggleDay = (dayValue: number) => {
    setExpandedDays((prev) =>
      prev.includes(dayValue)
        ? prev.filter((day) => day !== dayValue)
        : [...prev, dayValue],
    );
  };

  const addWorkingHour = (dayValue: number) => {
    append({
      centerId,
      dayOfWeek: dayValue,
      startTime: "09:00:00",
      endTime: "17:00:00",
      isClosed: false,
      isOpen24Hours: false,
    });

    if (!expandedDays.includes(dayValue)) {
      setExpandedDays((prev) => [...prev, dayValue]);
    }
  };

  const removeWorkingHour = (index: number) => {
    const target = getValues(`workingHours.${index}`);
    if (target?.id) {
      setRemovedIds((prev) => [...prev, target.id as number]);
    }
    remove(index);
  };

  const onSubmit = async (data: IFormData) => {
    try {
      setSubmitting(true);

      if (isUnset) {
        for (const id of serverIds) {
          await RemoveCenterWorkingHours(centerId, id);
        }

        toast.success("ساعت کاری مرکز تنظیم نشده شد");
        onClose();
        return;
      }

      for (const id of removedIds) {
        await RemoveCenterWorkingHours(centerId, id);
      }

      const updateItems: IUpdateWorkingHourItem[] = [];
      const addItems: IAddWorkingHourItem[] = [];

      for (const item of data.workingHours) {
        const startTime =
          item.isClosed || item.isOpen24Hours
            ? null
            : formatTimeForAPI(item.startTime);
        const endTime =
          item.isClosed || item.isOpen24Hours
            ? null
            : formatTimeForAPI(item.endTime);

        if (item.id) {
          updateItems.push({
            id: item.id,
            startTime,
            endTime,
            isClosed: item.isClosed,
            isOpen24Hours: item.isOpen24Hours,
          });
        } else {
          addItems.push({
            dayOfWeek: item.dayOfWeek,
            startTime,
            endTime,
            isClosed: item.isClosed,
            isOpen24Hours: item.isOpen24Hours,
          });
        }
      }

      if (updateItems.length) {
        await UpdateCenterWorkingHours({ centerId, items: updateItems });
      }

      if (addItems.length) {
        await AddCenterWorkingHours({ centerId, items: addItems });
      }

      toast.success("ساعت کاری مرکز با موفقیت ذخیره شد");
      onClose();
    } catch (error) {
      console.error("Error submitting working hours:", error);
      toast.error("خطا در ذخیره ساعت کاری");
    } finally {
      setSubmitting(false);
    }
  };

  const onerror = (err: any) => {
    console.log("err", err);
  };

  const getWorkingHoursForDay = (dayValue: number) => {
    return fields.filter((field) => field.dayOfWeek === dayValue);
  };

  const getRealIndex = (fieldId: string) => {
    return fields.findIndex((field) => field.id === fieldId);
  };

  return (
    <div className="w-full h-full flex flex-col bg-gray-50 relative">
      <div className="bg-white p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <Checkbox
            checked={isUnset}
            onChange={(event) => {
              const checked = event.target.checked;
              setIsUnset(checked);
              if (checked) {
                setValue("workingHours", []);
                setExpandedDays([]);
              } else if (serverIds.length) {
                setRemovedIds((prev) => [...new Set([...prev, ...serverIds])]);
              }
            }}
            size="medium"
            className="text-yellow-600"
          />
          <div>
            <span className="text-sm font-medium text-gray-700">
              تنظیم نشده
            </span>
            <p className="text-xs text-gray-400">
              با فعال کردن این گزینه، ساعت کاری مرکز تنظیم نشده در نظر گرفته
              میشود
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit, onerror)}
        className="flex-1 overflow-y-auto p-4 pb-24"
      >
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : isUnset ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <div className="text-6xl mb-4">⏰</div>
              <p className="text-gray-500 text-lg">ساعت کاری تنظیم نشده است</p>
              <p className="text-gray-400 text-sm mt-2">
                برای تنظیم ساعت کاری، تیک گزینه "تنظیم نشده" را بردارید
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {DAYS_OF_WEEK.map((day) => {
              const dayHours = getWorkingHoursForDay(day.value);
              const isExpanded = expandedDays.includes(day.value);

              return (
                <div
                  key={day.value}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all"
                >
                  <div
                    className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => toggleDay(day.value)}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          dayHours.length > 0 ? "bg-green-500" : "bg-gray-300"
                        }`}
                      />
                      <span className="font-medium text-gray-800">
                        {day.label}
                      </span>
                      {dayHours.length > 0 && (
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                          {dayHours.length} شیفت
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {dayHours.length === 0 && (
                        <span className="text-xs text-red-400">تعطیل</span>
                      )}
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="border-t border-gray-100 p-3 space-y-3">
                      {dayHours.length === 0 ? (
                        <div className="text-center py-4">
                          <p className="text-gray-400 text-sm">
                           این روز تعطیل میباشد
                          </p>
                        </div>
                      ) : (
                        dayHours.map((field) => {
                          const realIndex = getRealIndex(field.id);
                          return (
                            <div
                              key={field.id}
                              className="bg-gray-50 rounded-lg p-3 border border-gray-200 relative group"
                            >
                              <button
                                type="button"
                                onClick={() => removeWorkingHour(realIndex)}
                                className="absolute top-2 right-2 text-red-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-xs font-medium text-gray-600 mb-1">
                                    ساعت شروع
                                  </label>
                                  <Controller
                                    name={`workingHours.${realIndex}.startTime`}
                                    control={control}
                                    render={({ field }) => (
                                      <input
                                        {...field}
                                        type="time"
                                        value={formatTimeForInput(field.value)}
                                        onChange={(event) =>
                                          field.onChange(event.target.value)
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                                      />
                                    )}
                                  />
                                </div>

                                <div>
                                  <label className="block text-xs font-medium text-gray-600 mb-1">
                                    ساعت پایان
                                  </label>
                                  <Controller
                                    name={`workingHours.${realIndex}.endTime`}
                                    control={control}
                                    render={({ field }) => (
                                      <input
                                        {...field}
                                        type="time"
                                        value={formatTimeForInput(field.value)}
                                        onChange={(event) =>
                                          field.onChange(event.target.value)
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                                      />
                                    )}
                                  />
                                </div>

                                <div className="md:col-span-2 flex items-center gap-6">
                                  <Controller
                                    name={`workingHours.${realIndex}.isClosed`}
                                    control={control}
                                    render={({ field }) => (
                                      <label className="flex items-center gap-2 cursor-pointer">
                                        <Checkbox
                                          checked={field.value}
                                          onChange={(event) =>
                                            field.onChange(event.target.checked)
                                          }
                                          size="small"
                                        />
                                        <span className="text-sm text-gray-700">
                                          تعطیل
                                        </span>
                                      </label>
                                    )}
                                  />

                                  <Controller
                                    name={`workingHours.${realIndex}.isOpen24Hours`}
                                    control={control}
                                    render={({ field }) => (
                                      <label className="flex items-center gap-2 cursor-pointer">
                                        <Checkbox
                                          checked={field.value}
                                          onChange={(event) =>
                                            field.onChange(event.target.checked)
                                          }
                                          size="small"
                                        />
                                        <span className="text-sm text-gray-700">
                                          ۲۴ ساعته
                                        </span>
                                      </label>
                                    )}
                                  />
                                </div>
                              </div>
                            </div>
                          );
                        })
                      )}

                      <button
                        type="button"
                        onClick={() => addWorkingHour(day.value)}
                        className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors flex items-center justify-center gap-2 text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        افزودن شیفت جدید
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </form>

      <div className="sticky bottom-0 left-0 right-0 bg-white p-3 border-t border-gray-200 mt-auto flex justify-center z-10">
        <SubmitButtons
          loading={submitting}
          disabled={loading}
          onCancel={onClose}
          onSubmit={handleSubmit(onSubmit, onerror)}
        />
      </div>
    </div>
  );
};

export default WorkingHour;
