
"use client";

import { useEffect, useState } from "react";
import { getCenterDashboardInfo } from "./centerDashboard/service";

interface DashboardData {
  numberOfAppointmentsToday: number;
  numberOfBookedAppointments: number;
  numberOfPatients: number;
  numberOfActiveDoctors: number;
  numberOfCenterDoctors: number;
  numberOfRegisteredArticles: number;
  numberOfInsurance: number;
  numberOfSupplementaryInsurance: number;
  numberOfDepartments: number;
  numberOfFrequentlyAskedQuestions: number;
  numberOfRegisteredComments: number;
  numberOfRegisteredImages: number;
  numberOfBankAccounts: number;
}

export default function CenterWelcome() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await getCenterDashboardInfo();

        // در صورت وجود ساختار data در پاسخ API
        setData(response?.data);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    {
      label: "نوبت‌های امروز",
      value: data?.numberOfAppointmentsToday,
      color: "text-blue-600",
      bg: "bg-blue-50",
      icon: "📅",
    },
    {
      label: "نوبت‌های ثبت‌شده",
      value: data?.numberOfBookedAppointments,
      color: "text-green-600",
      bg: "bg-green-50",
      icon: "🗓️",
    },
    {
      label: "تعداد بیماران",
      value: data?.numberOfPatients,
      color: "text-purple-600",
      bg: "bg-purple-50",
      icon: "👥",
    },
    {
      label: "پزشکان فعال",
      value: data?.numberOfActiveDoctors,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      icon: "👨‍⚕️",
      description: `از ${data?.numberOfCenterDoctors ?? 0} پزشک مرکز`,
    },
    {
      label: "پزشکان مرکز",
      value: data?.numberOfCenterDoctors,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
      icon: "🩺",
    },
    {
      label: "مقالات ثبت‌شده",
      value: data?.numberOfRegisteredArticles,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      icon: "📚",
    },
    {
      label: "بیمه‌ها",
      value: data?.numberOfInsurance,
      color: "text-amber-600",
      bg: "bg-amber-50",
      icon: "🏥",
    },
    {
      label: "بیمه‌های تکمیلی",
      value: data?.numberOfSupplementaryInsurance,
      color: "text-orange-600",
      bg: "bg-orange-50",
      icon: "📋",
    },
    {
      label: "بخش‌های مرکز",
      value: data?.numberOfDepartments,
      color: "text-teal-600",
      bg: "bg-teal-50",
      icon: "🏢",
    },
    {
      label: "سؤالات متداول",
      value: data?.numberOfFrequentlyAskedQuestions,
      color: "text-pink-600",
      bg: "bg-pink-50",
      icon: "❓",
    },
    {
      label: "نظرات ثبت‌شده",
      value: data?.numberOfRegisteredComments,
      color: "text-rose-600",
      bg: "bg-rose-50",
      icon: "💬",
    },
    {
      label: "تصاویر ثبت‌شده",
      value: data?.numberOfRegisteredImages,
      color: "text-violet-600",
      bg: "bg-violet-50",
      icon: "🖼️",
    },
    {
      label: "حساب‌های بانکی",
      value: data?.numberOfBankAccounts,
      color: "text-slate-600",
      bg: "bg-slate-50",
      icon: "🏦",
    },
  ];

  return (
    <div className="min-h-screen p-6 bg-gray-50" dir="rtl">
      <div className="max-w-8xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <div className="bg-gradient-to-l from-sky-700 to-sky-800 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-2">
                  خوش آمدید به پنل مرکز
                </h1>

                <p className="text-sky-100 text-base md:text-lg">
                  کلینیک جامع تسکین | امروز:{" "}
                  {new Date().toLocaleDateString("fa-IR")}
                </p>
              </div>

              <div className="bg-white/20 backdrop-blur rounded-xl p-4 text-center">
                <div className="text-3xl font-bold">
                  {loading
                    ? "..."
                    : data?.numberOfActiveDoctors ?? "-"}
                </div>
                <div className="text-sm mt-1">پزشک فعال</div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/20 text-sky-100 text-sm">
              اطلاعات آماری مرکز بر اساس آخرین داده‌های دریافتی از سرور
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="bg-white rounded-xl p-10 text-center shadow-sm">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-sky-600 mx-auto mb-4" />
            <p className="text-gray-500">
              در حال دریافت اطلاعات داشبورد...
            </p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
            <p className="text-red-600 font-medium">
              دریافت اطلاعات داشبورد با خطا مواجه شد.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-3 text-sm text-red-700 hover:underline"
            >
              تلاش مجدد
            </button>
          </div>
        )}

        {/* Dashboard Stats */}
        {!loading && !error && data && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-gray-500 text-sm mb-3">
                        {stat.label}
                      </p>

                      <p className={`text-3xl font-bold ${stat.color}`}>
                        {stat.value?.toLocaleString("fa-IR") ?? 0}
                      </p>

                      {stat.description && (
                        <p className="text-xs text-gray-400 mt-2">
                          {stat.description}
                        </p>
                      )}
                    </div>

                    <div className={`${stat.bg} rounded-xl p-3 text-2xl`}>
                      {stat.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-400">
          کلینیک جامع تسکین | پنل مدیریت مرکزی
        </div>

      </div>
    </div>
  );
}
