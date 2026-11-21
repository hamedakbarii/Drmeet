"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Drawer } from "@mui/material";
import {
  Building2,
  ImageOff,
  RefreshCw,
  Stethoscope,
  X,
  ZoomIn,
} from "lucide-react";

import { IPagiationUISkeleton, IPaginationUI } from "@/common/ui/IPaginationUI";
import { ICONS } from "@/constants/icons";
import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";
import { useCentersPortfolios } from "@/modules/dashboard/ui/context/centersPortfolios";
import { IPortfolioWithCenter } from "@/modules/dashboard/ui/context/centersPortfolios/models";

import Filters from "./filters";

const PAGE_SIZE = 50;

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

const getPictureUrl = (picture?: string | null) => {
  if (!picture) return "/images/noPhoto.png";
  if (picture.startsWith("http")) return picture;
  return `${BASE_URL}${picture}`;
};

const CentersPortfoliosSection = () => {
  const {
    states: { portfolios, pagination, loading, error },
    handlers: { fetchAllCentersPortfolios },
  } = useCentersPortfolios();

  const allSearchParams = useGetAllSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const title = allSearchParams.title ?? "";
  const center = allSearchParams.center ?? "";
  const doctor = allSearchParams.doctor ?? "";

  const [pageNumber, setPageNumber] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [selected, setSelected] = useState<IPortfolioWithCenter | null>(null);

  const fetchData = useCallback(() => {
    fetchAllCentersPortfolios({
      pageNumber,
      pageSize: PAGE_SIZE,
      title,
      center,
      doctor,
    });
  }, [fetchAllCentersPortfolios, pageNumber, title, center, doctor]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  const toggleDrawer = (newOpen: boolean) => () => {
    setDrawerOpen(newOpen);
  };

  const handleSearch = () => {
    const params = new URLSearchParams(window.location.search);
    setPageNumber(1);
    fetchAllCentersPortfolios({
      pageNumber: 1,
      pageSize: PAGE_SIZE,
      title: params.get("title") ?? "",
      center: params.get("center") ?? "",
      doctor: params.get("doctor") ?? "",
    });
  };

  const handleReset = () => {
    setResetKey((key) => key + 1);
    setPageNumber(1);
    router.replace(pathname);
    fetchAllCentersPortfolios({ pageNumber: 1, pageSize: PAGE_SIZE });
  };

  const normalizedTitle = title.trim().toLowerCase();
  const normalizedCenter = center.trim().toLowerCase();
  const normalizedDoctor = doctor.trim().toLowerCase();

  const allPortfolios = useMemo<IPortfolioWithCenter[]>(() => {
    return portfolios.flatMap((group) => {
      if (Array.isArray(group.items)) {
        return group.items.map((item) => ({
          ...item,
          centerId: item.centerId ?? group.centerId,
          centerName: item.centerName ?? group.centerName,
        }));
      }

      const flatItem = group as unknown as IPortfolioWithCenter;
      return flatItem.id ? [flatItem] : [];
    });
  }, [portfolios]);

  const visiblePortfolios = useMemo(() => {
    return allPortfolios.filter((item) => {
      const titleValues = [
        item.title,
        item.centerDepartmentName ?? item.centerDepartmentSelectedName,
        item.centerServiceName,
      ]
        .map((value) => String(value ?? "").toLowerCase())
        .join(" ");
      const centerValue = String(item.centerName ?? "").toLowerCase();
      const doctorValue = String(item.doctorName ?? "").toLowerCase();

      return (
        (!normalizedTitle || titleValues.includes(normalizedTitle)) &&
        (!normalizedCenter || centerValue.includes(normalizedCenter)) &&
        (!normalizedDoctor || doctorValue.includes(normalizedDoctor))
      );
    });
  }, [allPortfolios, normalizedTitle, normalizedCenter, normalizedDoctor]);

  const centersCount = portfolios.length;

  const filtersProps = {
    loading,
    onSearch: handleSearch,
    onReset: handleReset,
  };

  return (
    <section className="flex w-full items-start gap-6 px-4 py-6">
      <Filters
        key={`desktop-${resetKey}`}
        {...filtersProps}
        className="hidden md:flex"
      />

      <div className="flex min-w-0 flex-1 flex-col items-end h-full">
        <ICONS.Filter
          className="mb-2 ml-4 text-gray-500 md:hidden"
          onClick={toggleDrawer(true)}
        />

        <div className="w-full">
          <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-sm font-medium text-blue-600">
                گالری نمونه کارها
              </p>
              <h1 className="text-xl font-bold text-gray-900 md:text-2xl">
                تمامی نمونه کارهای مراکز
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                نمونه کارهای ثبت‌شده توسط تمامی مراکز را در یکجا مشاهده کنید.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-600 shadow-sm">
                {allPortfolios.length.toLocaleString("fa-IR")} نمونه کار
              </span>
              <span className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
                {centersCount.toLocaleString("fa-IR")} مرکز
              </span>
            </div>
          </header>

          {loading ? (
            <div className="relative">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {Array.from({ length: 10 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex h-[400px] flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
                  >
                    <div className="h-48 animate-pulse bg-gray-100" />
                    <div className="flex-1 space-y-3 p-4">
                      <div className="h-5 w-2/3 animate-pulse rounded bg-gray-100" />
                      <div className="h-4 w-1/2 animate-pulse rounded bg-gray-100" />
                      <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                    </div>
                  </div>
                ))}
              </div>
              <IPagiationUISkeleton />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
              <RefreshCw size={36} className="mb-4 text-gray-400" />
              <h2 className="text-lg font-bold text-gray-900">
                نتوانستیم نمونه کارها را بارگذاری کنیم
              </h2>
              <p className="mt-2 text-sm text-gray-500">{error}</p>
              <button
                type="button"
                onClick={fetchData}
                className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                تلاش مجدد
              </button>
            </div>
          ) : visiblePortfolios.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
              <ImageOff size={40} className="mb-4 text-gray-300" />
              <h2 className="text-lg font-bold text-gray-900">
                {normalizedTitle || normalizedCenter || normalizedDoctor
                  ? "نتیجه‌ای یافت نشد"
                  : "نمونه کاری وجود ندارد"}
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                {normalizedTitle || normalizedCenter || normalizedDoctor
                  ? "فیلتر دیگری را امتحان کنید یا دکمه بازنشانی را بزنید."
                  : "در حال حاضر نمونه کاری توسط مراکز ثبت نشده است."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {visiblePortfolios.map((item) => (
                <article
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelected(item)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelected(item);
                    }
                  }}
                  className="group flex h-[400px] cursor-pointer flex-col overflow-hidden rounded-xl border border-gray-100 bg-white text-right shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={getPictureUrl(item.picture)}
                      alt={item.title ?? "نمونه کار"}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
                      {item.centerName && (
                        <span className="max-w-[70%] truncate rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-gray-700 shadow-sm">
                          {item.centerName}
                        </span>
                      )}
                      {item.doctorName && (
                        <span className="max-w-[45%] truncate rounded-full bg-blue-600/90 px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
                          {item.doctorName}
                        </span>
                      )}
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/30">
                      <span className="rounded-full bg-white/90 p-3 opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100">
                        <ZoomIn size={24} className="text-blue-600" />
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="line-clamp-1 text-base font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                      {item.title ?? "بدون عنوان"}
                    </h3>

                    <div className="mt-3 space-y-1.5 text-sm text-gray-500">
                      {(item.centerDepartmentName ||
                        item.centerDepartmentSelectedName) && (
                        <p>
                          بخش:{" "}
                          {item.centerDepartmentName ??
                            item.centerDepartmentSelectedName}
                        </p>
                      )}
                      {item.centerServiceName && (
                        <p>خدمت: {item.centerServiceName}</p>
                      )}
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3 text-[11px] text-gray-400">
                      {item.centerId ? (
                        <Link
                          href={`/centers/${item.centerId}`}
                          onClick={(event) => event.stopPropagation()}
                          className="font-semibold text-blue-600 transition hover:text-blue-700"
                        >
                          مشاهده مرکز
                        </Link>
                      ) : (
                        <span />
                      )}
                      <span dir="ltr">#{item.id}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {!loading && !error && (
            <IPaginationUI
              pagination={pagination}
              searchParams={false}
              onChange={(page) => setPageNumber(page)}
            />
          )}
        </div>
      </div>

      <Drawer open={drawerOpen} onClose={toggleDrawer(false)}>
        <Filters
          key={`mobile-${resetKey}`}
          {...filtersProps}
          className="mt-4 w-full"
        />
      </Drawer>

      {selected && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80"
              aria-label="بستن پیش نمایش"
            >
              <X size={22} />
            </button>

            <div className="flex items-center justify-center bg-gray-950">
              <img
                src={getPictureUrl(selected.picture)}
                alt={selected.title ?? "نمونه کار"}
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <div className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {selected.title ?? "بدون عنوان"}
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-500">
                    {selected.centerName && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1">
                        <Building2 size={14} />
                        {selected.centerName}
                      </span>
                    )}
                    {selected.doctorName && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                        <Stethoscope size={14} />
                        {selected.doctorName}
                      </span>
                    )}
                  </div>
                </div>

                {selected.centerId && (
                  <Link
                    href={`/centers/${selected.centerId}`}
                    className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    مشاهده صفحه مرکز
                  </Link>
                )}
              </div>

              <div className="mt-4 grid gap-2 border-t border-gray-100 pt-4 text-sm text-gray-600 sm:grid-cols-2">
                {(selected.centerDepartmentName ||
                  selected.centerDepartmentSelectedName) && (
                  <p>
                    بخش:{" "}
                    <span className="font-semibold text-gray-900">
                      {selected.centerDepartmentName ??
                        selected.centerDepartmentSelectedName}
                    </span>
                  </p>
                )}
                {selected.centerServiceName && (
                  <p>
                    خدمت:{" "}
                    <span className="font-semibold text-gray-900">
                      {selected.centerServiceName}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CentersPortfoliosSection;
