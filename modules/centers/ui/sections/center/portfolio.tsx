"use client";

import { GetAllByPortfolio } from "@/modules/dashboard/ui/sections/portfolio/service";
import React, { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";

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

export default function Portfolio({ centerId }: { centerId: number }) {
  const [portfolios, setPortfolios] = useState<IPortfolio[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedPortfolio, setSelectedPortfolio] = useState<IPortfolio | null>(
    null,
  );

  const BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

  const fetchData = async () => {
    try {
      setLoading(true);

      const response = await GetAllByPortfolio({ centerId });

      setPortfolios(response?.data.list ?? []);
    } catch (error) {
      console.error("FETCH PORTFOLIO ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!centerId) return;

    fetchData();
  }, [centerId]);

  const visiblePortfolios = portfolios.slice(0, 3);

  if (loading) {
    return (
      <div className="text-center py-10 text-slate-500">
        در حال دریافت نمونه کارها...
      </div>
    );
  }

  if (!portfolios.length) {
    return (
      <div className="text-center py-10 text-slate-400">
        نمونه کاری برای نمایش وجود ندارد.
      </div>
    );
  }

  return (
    <>
      {/* Portfolio Cards */}
      <div className="w-[90%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePortfolios.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedPortfolio(item)}
            className="group w-[400px] text-right bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={`${BASE_URL}${item.picture}`}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <div className="bg-white/90 rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn size={26} className="text-blue-600" />
                </div>
              </div>
            </div>

            <div className="flex justify-between items-start p-4">
              <div>
                <h3 className="font-bold text-slate-800">{item.title}</h3>
                {item?.centerDepartmentSelectedName ? (
                  <p className="text-sm text-slate-500">
                    بخش {item.centerDepartmentSelectedName}
                  </p>
                ) : (
                  "-"
                )}
              </div>
              <div className="text-slate-500">
                خدمت {item.centerServiceName}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Preview Modal */}
      {selectedPortfolio && (
        <div
          className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPortfolio(null)}
        >
          <div
            className="relative bg-white rounded-2xl overflow-hidden w-full max-w-4xl max-h-[90vh] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedPortfolio(null)}
              className="absolute top-4 right-4 z-10 bg-black/60 text-white rounded-full p-2 hover:bg-black/80 transition"
              aria-label="بستن پیش‌نمایش"
            >
              <X size={22} />
            </button>

            {/* Large Image */}
            <div className="bg-slate-950 flex items-center justify-center">
              <img
                src={`${BASE_URL}${selectedPortfolio.picture}`}
                alt={selectedPortfolio.title}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>

            {/* Image Information */}
            <div className="p-5">
              <h3 className="text-xl font-bold text-slate-800">
                {selectedPortfolio.title}
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                {selectedPortfolio.centerDepartmentSelectedName}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
