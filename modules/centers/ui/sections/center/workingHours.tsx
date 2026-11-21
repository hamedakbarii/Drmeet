"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

import {
  getCenterWorkingHours,
  ICenterWorkingHour,
} from "@/modules/centers/services";

const DAYS_OF_WEEK = [
  { value: 0, label: "شنبه" },
  { value: 1, label: "یکشنبه" },
  { value: 2, label: "دوشنبه" },
  { value: 3, label: "سه شنبه" },
  { value: 4, label: "چهارشنبه" },
  { value: 5, label: "پنجشنبه" },
  { value: 6, label: "جمعه" },
];

const formatTime = (value: string | null): string => {
  if (!value) return "-";
  const [hours = "00", minutes = "00"] = value.split(":");
  return `${hours}:${minutes}`;
};

interface WorkingHoursProps {
  centerId: number;
}

export const WorkingHours = ({ centerId }: WorkingHoursProps) => {
  const [workingHours, setWorkingHours] = useState<ICenterWorkingHour[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchData = async () => {
      try {
        const data = await getCenterWorkingHours(centerId);
        if (active) setWorkingHours(data);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchData();
    return () => {
      active = false;
    };
  }, [centerId]);

  if (!loading && workingHours.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
          ساعات کاری
        </h2>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm">
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-7 w-7 border-b-2 border-blue-500" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {DAYS_OF_WEEK.map((day) => {
              const shifts = workingHours.filter(
                (item) => item.dayOfWeek === day.value,
              );
              const open24 = shifts.some((item) => item.isOpen24Hours);

              return (
                <div
                  key={day.value}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-4"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 text-sm">
                      {day.label}
                    </p>

                    {shifts.length === 0 ? (
                      <p className="text-xs text-rose-400 mt-2">تعطیل</p>
                    ) : open24 ? (
                      <p className="text-xs text-emerald-600 mt-2">۲۴ ساعته</p>
                    ) : (
                      <div className="mt-2 space-y-1">
                        {shifts.map((shift, index) => (
                          <p
                            key={shift.id ?? index}
                            className="text-xs text-slate-600 flex items-center gap-1"
                          >
                            <Clock size={13} className="text-blue-500" />
                            {shift.isClosed
                              ? "تعطیل"
                              : `${formatTime(shift.startTime)} - ${formatTime(shift.endTime)}`}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
