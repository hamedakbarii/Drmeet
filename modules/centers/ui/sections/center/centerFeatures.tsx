import { MapUI } from "@/common/ui/map";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";

interface CenterFeaturesProps {
  center: IGetCenterByIdResponse;
}

export const CenterFeatures = ({ center }: CenterFeaturesProps) => {
  console.log(center)
  return (
    <>
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">بخش‌ها</p>
        <div className="flex items-center gap-3">
          {center.centerDepartment.map((d) => (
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
        {/* TODO: Uncomment this section */}
        {/* <div className="flex items-center gap-3">
          {center.contractedBasicInsurances.map((c) => (
            <p key={c.departmentId} className="text-gray-700 border border-gray-300 rounded-sm py-1.5 px-3">
              {c.departmentName}
            </p>
          ))}
        </div> */}
      </div>
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">بیمه‌های تکمیلی طرف قرارداد</p>
        {/* TODO: Uncomment this section */}
        {/* <div className="flex items-center gap-3">
          {center.contractedSupplementalInsurances.map((c) => (
            <p key={c.departmentId} className="text-gray-700 border border-gray-300 rounded-sm py-1.5 px-3">
              {c.departmentName}
            </p>
          ))}
        </div> */}
      </div>
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">آدرس</p>
        <div className="flex h-[300px]">
          <MapUI
            coordination={{
              lat: center.location.latitude,
              lng: center.location.longitude,
            }}
          />
        </div>
      </div>
    </>
  );
};
