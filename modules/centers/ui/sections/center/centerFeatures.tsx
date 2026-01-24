import { Suspense } from "react";
import Image from "next/image";

import { MapUI } from "@/common/ui/map";

import { Commnets } from "./commnets";
import { DoctorVisitInfo } from "./doctorVisitInfo";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";

interface CenterFeaturesProps {
  centerData: IGetCenterByIdResponse;
  doctorId?: string;
  departmentId?: string;
  serviceId?: string;
  reservedTimes: number[] | null;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const CenterFeatures = ({
  centerData,
  doctorId,
  reservedTimes,
  serviceId,
}: CenterFeaturesProps) => {
  const findDoctor = () => {
    if (!doctorId) return;

    const selectedDoctor = centerData.centerDoctors?.find(
      (d) => d.id.toString() === doctorId
    );
    if (!selectedDoctor) return;

    return selectedDoctor;
  };

  return (
    <>
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">بخش‌ها</p>
        <div className="flex flex-wrap items-center gap-3">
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
        <div className="flex flex-wrap items-center gap-2">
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
        <div className="flex flex-wrap items-center gap-2">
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

      {doctorId && (
        <Suspense fallback={<p>Loading...</p>}>
          <DoctorVisitInfo
            centerId={centerData.center.id}
            selectedDoctor={findDoctor()}
            serviceId={serviceId}
            reservedTimes={reservedTimes}
          />
        </Suspense>
      )}

      <Commnets
        centerId={centerData.center.id}
        headerTitle="لطفا تجربه درمان از مراجعه به این مرکز را بنویسید:"
        headerSubtitle="کیفیت درمان، مدت زمان درمان، دارو های مصرفی و نحوه برخورد کارکنان مرکز"
      />
    </>
  );
};
