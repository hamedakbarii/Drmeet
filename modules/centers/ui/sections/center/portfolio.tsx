"use client";

import { GetAllByPortfolio } from "@/modules/dashboard/ui/sections/portfolio/service";

import { useCallback, useEffect, useRef, useState } from "react";

import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import Link from "next/link";

import { ICONS } from "@/constants/icons";

interface IPortfolio {
  id: number;
  title: string;
  centerName: string;
  centerServiceName: string;
  centerDepartmentName: string | null;
  doctorName: string;
  picture: string;
}

interface PortfolioProps {
  centerId: number;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "").replace(
    /\/+$/,
    "",
  ) ?? "";

const FALLBACK_IMAGE = "/images/noPhoto.png";

const getImageUrl = (picture?: string | null): string => {
  console.log("here", picture);

  if (!picture) return FALLBACK_IMAGE;

  // If image URL is already absolute
  if (/^https?:\/\//i.test(picture)) {
    return picture;
  }

  return `${BASE_URL}/${picture.replace(/^\/+/, "")}`;
};

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}

const PortfolioImage = ({
  src,
  alt,
  className,
  sizes,
}: PortfolioImageProps) => {
  const [imageSrc, setImageSrc] = useState(src || FALLBACK_IMAGE);

  useEffect(() => {
    setImageSrc(src || FALLBACK_IMAGE);
  }, [src]);

  const handleImageError = () => {
    if (imageSrc !== FALLBACK_IMAGE) {
      setImageSrc(FALLBACK_IMAGE);
    }
  };

  return (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      unoptimized
      sizes={sizes}
      className={className}
      onError={handleImageError}
    />
  );
};

export default function Portfolio({ centerId }: PortfolioProps) {
  const [portfolios, setPortfolios] = useState<IPortfolio[]>([]);

  const [loading, setLoading] = useState(true);

  const [hasError, setHasError] = useState(false);

  const [selectedPortfolio, setSelectedPortfolio] = useState<IPortfolio | null>(
    null,
  );

  // Prevent old requests from updating the state
  const requestIdRef = useRef(0);

  // ==============================
  // Fetch Portfolio Data
  // ==============================

  const fetchData = useCallback(async () => {
    if (!centerId) {
      setPortfolios([]);
      setLoading(false);
      return;
    }

    const requestId = ++requestIdRef.current;

    try {
      setLoading(true);
      setHasError(false);

      const response = await GetAllByPortfolio({ centerId });

      // Ignore outdated requests
      if (requestId !== requestIdRef.current) return;

      setPortfolios(response?.data?.list ?? []);
    } catch (error) {
      if (requestId !== requestIdRef.current) return;

      console.error("FETCH PORTFOLIO ERROR:", error);

      setPortfolios([]);
      setHasError(true);
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [centerId]);

  useEffect(() => {
    setPortfolios([]);
    setSelectedPortfolio(null);
    setHasError(false);

    fetchData();

    return () => {
      requestIdRef.current += 1;
    };
  }, [centerId, fetchData]);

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

  if (hasError) {
    return (
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center py-16 bg-slate-50 rounded-3xl border border-slate-100 gap-4">
          <p className="text-red-500">دریافت نمونه کارها با خطا مواجه شد.</p>

          <button
            type="button"
            onClick={fetchData}
            className="px-5 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            تلاش مجدد
          </button>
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
            <div className="flex items-center gap-1 text-gray-400 text-sm transition-all duration-200 hover:text-blue-600">
              <span>نمایش همه</span>

              <ICONS.ChevronLeft size={16} />
            </div>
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
              {/* Card Image */}

              <div className="relative h-56 md:h-64 overflow-hidden bg-slate-100">
                <PortfolioImage
                  src={getImageUrl(item.picture)}
                  alt={item.title || "نمونه کار"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Hover Overlay */}

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <div className="bg-white/90 rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn size={26} className="text-blue-600" />
                  </div>
                </div>
              </div>

              {/* Card Information */}

              <div className="flex justify-between items-start gap-3 p-4">
                <div className="min-w-0">
                  {item.centerDepartmentName ? (
                    <p className="text-sm text-slate-500 mt-2">
                      بخش {item.centerDepartmentName}
                    </p>
                  ) : (
                    <p className="text-sm text-slate-400 mt-2">-</p>
                  )}

                  {item.doctorName && (
                    <p className="text-xs text-slate-400 mt-2">
                      پزشک: {item.doctorName}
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

            <div className="relative bg-slate-950 w-full h-[50vh] md:h-[72vh]">
              <PortfolioImage
                src={getImageUrl(selectedPortfolio.picture)}
                alt={selectedPortfolio.title || "نمونه کار"}
                sizes="(max-width: 768px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            {/* Image Information */}

            <div className="p-5">
              <h3 className="text-xl font-bold text-slate-800">
                {selectedPortfolio.title}
              </h3>

              {selectedPortfolio.centerDepartmentName && (
                <p className="text-sm text-slate-500 mt-2">
                  بخش {selectedPortfolio.centerDepartmentName}
                </p>
              )}

              {selectedPortfolio.centerServiceName && (
                <p className="text-sm text-slate-500 mt-1">
                  خدمت {selectedPortfolio.centerServiceName}
                </p>
              )}

              {selectedPortfolio.doctorName && (
                <p className="text-sm text-slate-500 mt-1">
                  پزشک: {selectedPortfolio.doctorName}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
