import Image from "next/image";

import { MapUI } from "@/common/ui/map";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";
import { Commnets } from "./commnets";
import { DoctorVisitInfo } from "./doctorVisitInfo";
import { Suspense } from "react";

interface CenterFeaturesProps {
  centerData: IGetCenterByIdResponse;
  doctorId?: string;
}

export const CenterFeatures = ({
  centerData,
  doctorId,
}: CenterFeaturesProps) => {
  return (
    <>
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">بخش‌ها</p>
        <div className="flex items-center gap-3">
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
                    src={"data:image/png;base64," + c.picture}
                    alt={c.name}
                    className="object-cover"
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
                    src={"data:image/png;base64," + c.picture}
                    alt={c.name}
                    className="object-cover"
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
          {centerData.center.location &&
          centerData.center.location.latitude &&
          centerData.center.location.latitude ? (
            <MapUI
              coordination={{
                lat: centerData.center.location.latitude || 1,
                lng: centerData.center.location.longitude || 2,
              }}
            />
          ) : (
            <p>موقعیت مکانی مشخص نشده</p>
          )}
        </div>
      </div>

      <Suspense fallback={<p>Loading...</p>}>
        <DoctorVisitInfo doctorId={doctorId} />
      </Suspense>

      <Commnets
        centerId={centerData.center.id}
        headerTitle="لطفا تجربه درمان از مراجعه به این مرکز را بنویسید:"
        headerSubtitle="کیفیت درمان، مدت زمان درمان، دارو های مصرفی و نحوه برخورد کارکنان مرکز"
      />
    </>
  );
};
