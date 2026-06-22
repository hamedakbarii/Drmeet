import { Suspense } from "react";
import Image from "next/image";

import { MapUI } from "@/common/ui/map";

import { Commnets } from "./commnets";
import { DoctorVisitInfo } from "./doctors/doctorVisitInfo";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";
import { ICONS } from "@/constants/icons";

interface CenterFeaturesProps {
  centerData: IGetCenterByIdResponse;
  doctorId?: string;
  departmentId?: string;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const CenterFeatures = ({
  centerData,
  doctorId,
}: CenterFeaturesProps) => {
  const generateCenterDoctorOptions = () => {
    if (!centerData.centerDoctors) return [];

    const doctors = centerData.centerDoctors;
    return doctors.map((d) => ({
      label: d.fullName,
      value: d.id,
      picture: d.picture,
    }));
  };

  return (
    <>
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">بخش‌ها</p>
        <div className="flex flex-wrap items-center gap-3 max-h-44 overflow-y-auto">
          {centerData.centerDepartment?.map((d) => (
            <p
              key={d.departmentId}
              className="text-gray-700 border border-gray-300 rounded-sm py-1.5 px-3"
            >
              {d.departmentName}
            </p>
          ))}
        </div>
      </div>
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">بیمه‌های طرف قرارداد</p>
        <div className="flex flex-wrap items-center gap-2 max-h-44 overflow-y-auto">
          {centerData.contractedBasicInsurances ? (
            centerData.contractedBasicInsurances.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-2 text-gray-700 rounded-sm py-1.5 px-3"
              >
                <div className="relative size-7 rounded-full border border-gray-300 overflow-hidden">
                  <Image
                    fill
                    src={BASE_URL + c.picture}
                    alt={c.name}
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <span>{c.name}</span>
              </div>
            ))
          ) : (
            <p>بیمه‌ای ثبت نشده است</p>
          )}
        </div>
      </div>
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">بیمه‌های تکمیلی طرف قرارداد</p>
        <div className="flex flex-wrap items-center gap-2 max-h-44 overflow-y-auto">
          {centerData.contractedSupplementalInsurances ? (
            centerData.contractedSupplementalInsurances.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-2 text-gray-700 rounded-sm py-1.5 px-3"
              >
                <div className="relative size-7 rounded-full border border-gray-300 overflow-hidden">
                  <Image
                    fill
                    src={BASE_URL + c.picture}
                    alt={c.name}
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <span>{c.name}</span>
              </div>
            ))
          ) : (
            <p>بیمه‌ای ثبت نشده است</p>
          )}
        </div>
      </div>

      <Suspense
        fallback={
          <div className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-50">
            <ICONS.Loader className="size-5 animate-spin text-gray-500" />
            <p className="text-sm">در حال دریافت اطلاعات پزشک...</p>
          </div>
        }
      >
        <DoctorVisitInfo
          centerId={centerData.center.id}
          selectedDoctorId={doctorId}
          centerDoctorOptions={generateCenterDoctorOptions()}
        />
      </Suspense>

      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">آدرس</p>
        <div className="flex h-[300px]">
          {centerData.center.location ? (
            <MapUI
              coordination={{
                lat: centerData.center.location.latitude || 1,
                lng: centerData.center.location.longitude || 2,
              }}
            />
          ) : (
            <p>موقعیت مکانی ثبت نشده</p>
          )}
        </div>
      </div>

      <Commnets
        centerId={centerData.center.id}
        headerTitle="لطفا تجربه درمان از مراجعه به این مرکز را بنویسید:"
        headerSubtitle="کیفیت درمان، مدت زمان درمان، دارو های مصرفی و نحوه برخورد کارکنان مرکز"
      />
    </>
  );
};
