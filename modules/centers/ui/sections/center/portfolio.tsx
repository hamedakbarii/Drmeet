
"use client";

import { GetAllByPortfolio } from "@/modules/dashboard/ui/sections/portfolio/service";
import React, { useCallback, useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import Link from "next/link";

import { TooltipUI } from "@/common/ui/tooltipUI";
import { ICONS } from "@/constants/icons";

interface IPortfolio {
  id: number;
  title: string;
  centerId: number;
  centerName: string;
  centerDepartmentSelectedId: number;
  centerDepartmentSelectedName: string;
  doctorId: number;
  doctorName: string;
  picture: string;
  centerServiceName: string;
}

interface PortfolioProps {
  centerId: number;
}

export default function Portfolio({ centerId }: PortfolioProps) {
  const [portfolios, setPortfolios] = useState<IPortfolio[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedPortfolio, setSelectedPortfolio] =
    useState<IPortfolio | null>(null);

  const BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);

      const response = await GetAllByPortfolio({ centerId });

      setPortfolios(response?.data?.list ?? []);
    } catch (error) {
      console.error("FETCH PORTFOLIO ERROR:", error);
      setPortfolios([]);
    } finally {
      setLoading(false);
    }
  }, [centerId]);

  useEffect(() => {
    if (!centerId) {
      setPortfolios([]);
      return;
    }

    fetchData();
  }, [centerId, fetchData]);

  // Close modal with Escape key
  useEffect(() => {
    if (!selectedPortfolio) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPortfolio(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPortfolio]);

  const visiblePortfolios = portfolios.slice(0, 3);

  const getImageUrl = (picture?: string) => {
    return picture ? `${BASE_URL}${picture}` : "/images/noPhoto.png";
  };

  if (loading) {
    return (
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-center items-center py-16">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />

            <p className="text-slate-500 text-sm">
              در حال دریافت نمونه کارها...
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (!portfolios.length) {
    return (
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center py-16 bg-slate-50 rounded-3xl border border-slate-100">
          <p className="text-slate-500 font-medium">
            نمونه کاری برای نمایش وجود ندارد.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Portfolio Section */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-b from-white to-slate-50/50">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />

          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            نمونه کار
          </h2>

          <Link
            href="/centers-portfolios"
            aria-label="نمایش همه نمونه کارها"
            className="mr-auto"
          >
            <TooltipUI title="نمایش همه نمونه کارها">
              <ICONS.ChevronLeft className="cursor-pointer text-gray-500 hover:text-blue-600 transition-colors" />
            </TooltipUI>
          </Link>
        </div>

        {/* Portfolio Cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {visiblePortfolios.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedPortfolio(item)}
              className="group w-full text-right bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {/* Image */}
              <div className="relative h-56 md:h-64 overflow-hidden bg-slate-100">
                <img
                  src={getImageUrl(item.picture)}
                  alt={item.title || "نمونه کار"}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/noPhoto.png";
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <div className="bg-white/90 rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn size={26} className="text-blue-600" />
                  </div>
                </div>
              </div>

              {/* Information */}
              <div className="flex justify-between items-start gap-3 p-4">

                <div className="min-w-0">
                  <h3 className="font-bold text-slate-800 truncate">
                    {item.title || "بدون عنوان"}
                  </h3>

                  {item.centerDepartmentSelectedName ? (
                    <p className="text-sm text-slate-500 mt-2">
                      بخش {item.centerDepartmentSelectedName}
                    </p>
                  ) : (
                    <p className="text-sm text-slate-400 mt-2">
                      -
                    </p>
                  )}
                </div>

                {item.centerServiceName && (
                  <div className="text-sm text-slate-500 shrink-0">
                    خدمت {item.centerServiceName}
                  </div>
                )}

              </div>
            </button>
          ))}

        </div>
      </section>

      {/* Preview Modal */}
      {selectedPortfolio && (
        <div
          className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPortfolio(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedPortfolio.title || "پیش‌نمایش نمونه کار"}
            className="relative bg-white rounded-2xl overflow-hidden w-full max-w-4xl max-h-[90vh] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedPortfolio(null)}
              className="absolute top-4 right-4 z-20 bg-black/60 text-white rounded-full p-2 hover:bg-black/80 transition"
              aria-label="بستن پیش‌نمایش"
            >
              <X size={22} />
            </button>

            {/* Large Image */}
            <div className="bg-slate-950 flex items-center justify-center min-h-[250px]">
              <img
                src={getImageUrl(selectedPortfolio.picture)}
                alt={selectedPortfolio.title || "نمونه کار"}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/noPhoto.png";
                }}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>

            {/* Image Information */}
            <div className="p-5">
              <h3 className="text-xl font-bold text-slate-800">
                {selectedPortfolio.title}
              </h3>

              {selectedPortfolio.centerDepartmentSelectedName && (
                <p className="text-sm text-slate-500 mt-2">
                  بخش {selectedPortfolio.centerDepartmentSelectedName}
                </p>
              )}

              {selectedPortfolio.centerServiceName && (
                <p className="text-sm text-slate-500 mt-1">
                  خدمت {selectedPortfolio.centerServiceName}
                </p>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
