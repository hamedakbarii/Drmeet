"use client";

import { SubmitButtons } from "@/common/ui/submitButtons";
import { Controller, useForm, useFieldArray } from "react-hook-form";
import {
  AddCenterWorkingHours,
  GetCenterWorkingHoursByCenter,
} from "./service";
import { useEffect, useState } from "react";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { Checkbox } from "@mui/material";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { IFormData, IProps } from "./types";

const DAYS_OF_WEEK = [
  { value: 0, label: "شنبه" },
  { value: 1, label: "یکشنبه" },
  { value: 2, label: "دوشنبه" },
  { value: 3, label: "سه‌شنبه" },
  { value: 4, label: "چهارشنبه" },
  { value: 5, label: "پنجشنبه" },
  { value: 6, label: "جمعه" },
];

const WorkingHour = ({ centerId, onClose }: IProps) => {
  const { handleSubmit, control, setValue } = useForm<IFormData>({
    defaultValues: {
      workingHours: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "workingHours",
  });

  const [loading, setLoading] = useState(false);
  const [expandedDays, setExpandedDays] = useState<number[]>([]);
  const [isUnset, setIsUnset] = useState(false);

  // --- توابع کمکی برای نرمال‌سازی داده‌های دریافتی از سرور ---

  // تبدیل نام روز به عدد
  const getDayValueFromName = (dayName: string): number => {
    const dayMap: Record<string, number> = {
      شنبه: 0,
      یکشنبه: 1,
      دوشنبه: 2,
      سه‌شنبه: 3,
      چهارشنبه: 4,
      پنجشنبه: 5,
      جمعه: 6,
    };
    return dayMap[dayName] ?? 0;
  };

  // تبدیل زمان 12 ساعته (AM/PM) به 24 ساعته (HH:mm)
  const convertTo24Hour = (time12h: string) => {
    if (!time12h) return "09:00";
    if (!time12h.includes("AM") && !time12h.includes("PM")) {
      return time12h.substring(0, 5);
    }

    const [time, modifier] = time12h.split(" ");
    let [hours, minutes] = time.split(":");

    let hoursNum = parseInt(hours, 10);
    if (modifier === "PM" && hoursNum < 12) {
      hoursNum += 12;
    }
    if (modifier === "AM" && hoursNum === 12) {
      hoursNum = 0;
    }

    return `${hoursNum.toString().padStart(2, "0")}:${minutes}`;
  };

  // --- دریافت داده‌ها ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await GetCenterWorkingHoursByCenter(centerId);

        if (res?.data && Array.isArray(res.data) && res.data.length > 0) {
          const formattedData = res.data.map((item: any) => ({
            centerId: item.centerId || item.CenterId,
            // اگر سرور نام روز فرستاده بود، به عدد تبدیل می‌کنیم
            dayOfWeek:
              typeof item.dayOfWeek === "string"
                ? getDayValueFromName(item.dayOfWeek)
                : item.dayOfWeek,
            title: item.title || item.Title || "",
            startTime: convertTo24Hour(item.startTime || item.StartTime),
            endTime: convertTo24Hour(item.endTime || item.EndTime),
            isClosed: item.isClosed ?? item.IsClosed ?? false,
            description: item.description || item.Description || "",
          }));

          setValue("workingHours", formattedData);
          setIsUnset(false);

          // باز کردن خودکار روزهایی که شیفت دارند
          const daysWithShifts = formattedData.map((d: any) => d.dayOfWeek);
          setExpandedDays(Array.from(new Set(daysWithShifts)) as number[]);
        } else {
          setIsUnset(true);
        }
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
        ? prev.filter((d) => d !== dayValue)
        : [...prev, dayValue],
    );
  };

  const addWorkingHour = (dayValue: number) => {
    append({
      centerId: centerId,
      dayOfWeek: dayValue,
      title: "",
      startTime: "09:00",
      endTime: "17:00",
      isClosed: false,
      description: "",
    });

    if (!expandedDays.includes(dayValue)) {
      setExpandedDays((prev) => [...prev, dayValue]);
    }
  };

  const removeWorkingHour = (index: number) => {
    remove(index);
  };

  const formatTimeForInput = (timeString: string) => {
    if (!timeString) return "09:00";
    const parts = timeString.split(":");
    if (parts.length >= 2) {
      return `${parts[0]}:${parts[1]}`;
    }
    return "09:00";
  };

  // فرمت زمان برای ارسال به سرور
  const formatTimeForAPI = (time: string) => {
    if (!time) return "09:00:00.000";
    const shortTime = time.substring(0, 5);
    return `${shortTime}:00.000`;
  };

  const onSubmit = async (data: IFormData) => {
    try {
      if (isUnset) {
        onClose();
        return;
      }

      // نام روزها برای ارسال به سرور (اگر سرور کلمه بخواهد)
      const dayNames = [
        "شنبه",
        "یکشنبه",
        "دوشنبه",
        "سه‌شنبه",
        "چهارشنبه",
        "پنجشنبه",
        "جمعه",
      ];

      for (const item of data.workingHours) {
        // ساختاردهی دقیقاً مطابق Swagger (PascalCase)
        const payload: any = {
          CenterId: centerId,
          // اگر سرور برای POST هم کلمه (مثل "شنبه") می‌خواهد، خط زیر را از کامنت خارج کنید:
          // DayOfWeek: dayNames[item.dayOfWeek],
          DayOfWeek: item.dayOfWeek, // اگر سرور عدد می‌خواهد، این خط فعال باشد
          Title: item.title,
          StartTime: formatTimeForAPI(item.startTime),
          EndTime: formatTimeForAPI(item.endTime),
          IsClosed: item.isClosed,
          Description: item.description,
        };

        console.log("Sending Payload:", payload);
        await AddCenterWorkingHours(payload);
      }

      onClose();
    } catch (error) {
      console.error("Error submitting:", error);
    }
  };

  const onerror = (err: any) => {
    console.log("err", err);
  };

  const getWorkingHoursForDay = (dayValue: number) => {
    return fields.filter((field) => field.dayOfWeek === dayValue);
  };

  const getRealIndex = (fieldId: string) => {
    return fields.findIndex((f) => f.id === fieldId);
  };

  return (
    <div className="w-full h-full flex flex-col bg-gray-50 relative">
      <div className="bg-white p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <Checkbox
            checked={isUnset}
            onChange={(e) => {
              setIsUnset(e.target.checked);
              if (e.target.checked) {
                setValue("workingHours", []);
                setExpandedDays([]);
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
              می‌شود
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
                  {/* هدر روز */}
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

                  {/* محتوای روز */}
                  {isExpanded && (
                    <div className="border-t border-gray-100 p-3 space-y-3">
                      {dayHours.length === 0 ? (
                        <div className="text-center py-4">
                          <p className="text-gray-400 text-sm">
                            این روز تعطیل می‌باشد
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
                                    عنوان شیفت
                                  </label>
                                  <Controller
                                    name={`workingHours.${realIndex}.title`}
                                    control={control}
                                    render={({ field }) => (
                                      <TextFieldUI
                                        {...field}
                                        fullWidth
                                        placeholder="مثال: شیفت صبح"
                                        size="small"
                                      />
                                    )}
                                  />
                                </div>

                                <div>
                                  <label className="block text-xs font-medium text-gray-600 mb-1">
                                    توضیحات
                                  </label>
                                  <Controller
                                    name={`workingHours.${realIndex}.description`}
                                    control={control}
                                    render={({ field }) => (
                                      <TextFieldUI
                                        {...field}
                                        fullWidth
                                        placeholder="توضیحات اختیاری"
                                        size="small"
                                      />
                                    )}
                                  />
                                </div>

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
                                        onChange={(e) => {
                                          field.onChange(e.target.value);
                                        }}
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
                                        onChange={(e) => {
                                          field.onChange(e.target.value);
                                        }}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                                      />
                                    )}
                                  />
                                </div>

                                <div className="md:col-span-2">
                                  <Controller
                                    name={`workingHours.${realIndex}.isClosed`}
                                    control={control}
                                    render={({ field }) => (
                                      <label className="flex items-center gap-2 cursor-pointer">
                                        <Checkbox
                                          checked={field.value}
                                          onChange={(e) =>
                                            field.onChange(e.target.checked)
                                          }
                                          size="small"
                                        />
                                        <span className="text-sm text-gray-700">
                                          تعطیل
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
          onCancel={onClose}
          onSubmit={handleSubmit(onSubmit, onerror)}
        />
      </div>
    </div>
  );
};

export default WorkingHour;
