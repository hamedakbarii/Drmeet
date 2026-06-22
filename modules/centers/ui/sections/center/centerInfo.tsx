import Image from "next/image";

import { ToShamsiDate } from "@/lib/dateTimeHelper";

import { Services } from "@/common/ui/services";
import { PictureGallery } from "@/common/ui/pictureGallery";

import { DoctorCard } from "./doctors/doctorCard";
import { CenterBlogsSlider } from "./centerBlogsSlider";
import { CenterQA } from "./centerQA";

import { ICONS } from "@/constants/icons";
import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";
import { PictureTypesLabel } from "@/constants/enums";

interface CenterInfoProps {
  centerData: IGetCenterByIdResponse;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const CenterInfo = ({ centerData }: CenterInfoProps) => {
  const { center, servicesAvailable } = centerData;

  const centerInfos = [
    {
      label: "توضیحات",
      value: center.description || "ثبت نشده",
      icon: ICONS.Description,
    },
  ];

  return (
    <div className="flex flex-col gap-10">
      {/* Top Section */}
      <div className="bg-gray-100 rounded-xl p-2">
        {centerInfos.map(({ value }, index) => (
          <div key={index}>
            <div className="w-full flex gap-10 justify-center items-center flex-col">
              <h3 className="md:inline-block w-fit text-[17px] font-semibold">
                توضیحات
              </h3>
              <p className="text-justify w-[85%] font-normal text-xs">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col gap-10">
        <div className="space-y-2 border border-gray-200 p-6 rounded-lg">
          <h2 className="text-lg text-slate-700 font-semibold text-center">
            خدمات قابل ارائه
          </h2>

          <Services services={servicesAvailable?.map((s) => s.name) || []} />
        </div>

        <div className="space-y-2 border border-gray-200 p-6 rounded-lg">
          <h2 className="text-lg text-slate-700 font-semibold text-center">
            مقالات
          </h2>

          <CenterBlogsSlider centerId={center.id} />
        </div>

        <div className="space-y-2 border border-gray-200 p-6 rounded-lg">
          <h2 className="text-lg text-slate-700 font-semibold text-center">
            پزشکان
          </h2>

          {centerData.centerDoctors.length > 0 ? (
            <div className="p-2">
              <DoctorCard doctors={centerData.centerDoctors} />
            </div>
          ) : (
            <span className="text-sm text-gray-500">
              - پزشکی برای این مرکز ثبت نشده است!
            </span>
          )}
        </div>

        <div className="space-y-2 border border-gray-200 p-6 rounded-lg">
          <h2 className="text-lg text-slate-700 font-semibold text-center">
            بیوگرافی
          </h2>
          <p className="rounded-xl bg-gray-100 text-gray-600 text-justify px-7 py-5">
            {center.bio}
          </p>
        </div>

        <div className="space-y-4 border border-gray-200 p-6 rounded-lg">
          <h2 className="text-lg text-slate-700 font-semibold text-center">
            گالری تصاویر
          </h2>

          <PictureGallery
            pictures={centerData.picture.map((p) => ({
              picture: p.picture,
              caption: PictureTypesLabel[p.pictureType],
            }))}
          />
        </div>

        <div className="space-y-4 border border-gray-200 p-6 rounded-lg">
          <h2 className="text-lg text-slate-700 font-semibold text-center">
            سوالات متداول
          </h2>
          <div className="rounded-xl text-gray-600 text-justify px-7 py-5">
            <CenterQA centerId={center.id} />
          </div>
        </div>
      </div>
    </div>
  );
};
