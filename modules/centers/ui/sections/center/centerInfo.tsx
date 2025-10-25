import Image from "next/image";

import { ToShamsiDate } from "@/lib/dateTimeHelper";

import { TooltipUI } from "@/common/ui/tooltipUI";
import { Services } from "@/common/ui/services";

import { DoctorCard } from "./doctorCard";
import { CenterBlogsSlider } from "./centerBlogsSlider";
import { PictureGallery } from "@/common/ui/pictureGallery";

import { ICONS } from "@/constants/icons";
import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";
import { PictureTypesLabel } from "@/constants/enums/pictureTypes";

interface CenterInfoProps {
  centerData: IGetCenterByIdResponse;
}

export const CenterInfo = ({ centerData }: CenterInfoProps) => {
  const { center, centerDepartment, servicesAvailable } = centerData;

  const centerInfos = [
    {
      label: "نام مرکز",
      value: center.name,
      icon: ICONS.IdCard,
    },
    {
      label: "مدیر مرکز",
      value: center.adminName,
      icon: ICONS.Admin,
    },
    {
      label: "استان",
      value: center.provinceName,
      icon: ICONS.Province,
    },
    {
      label: "شهر",
      value: center.cityName,
      icon: ICONS.City,
    },
    {
      label: "منطقه",
      value: center.region,
      icon: ICONS.Compass,
    },
    {
      label: "تاریخ تاسیس",
      value: center.dateOfEstablishment
        ? ToShamsiDate(center.dateOfEstablishment)
        : "نامشخص",
      icon: ICONS.Shifts,
    },
    {
      label: "نشانی",
      value: center.address || "مشخص نشده",
      icon: ICONS.Location,
    },
    {
      label: "توضیحات",
      value: center.description || "مشخص نشده",
      icon: ICONS.Description,
    },
  ];

  return (
    <>
      <div className="bg-gray-100 rounded-xl p-2 space-y-5">
        <div className="flex flex-col md:flex-row  items-center md:items-start justify-between sm:justify-start sm:px-0 gap-2 sm:gap-5 px-10">
          <div className="!space-y-2 w-fit">
            <div className="relative size-20 rounded-full overflow-hidden">
              <Image
                fill
                src={
                  center.mainPicture
                    ? "data:image/png;base64," + center.mainPicture
                    : "/images/noProfile.png"
                }
                alt="doctor-img"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2 items-center justify-center md:items-start md:justify-start">
            <p className="w-fit text-gray-50 text-sm bg-[#0095de] rounded-full px-3 py-1.5">
              {center.name}
            </p>
            <p className="text-gray-500">{center.email}</p>
            <TooltipUI title="تعداد بخش مرکز">
              <span className="flex items-center justify-start gap-1">
                <ICONS.User className="size-5" />
                <p className="text-lg">
                  {(centerDepartment?.length || 0).toLocaleString("fa")}
                </p>
              </span>
            </TooltipUI>
          </div>
        </div>

        <div className="space-y-1">
          {centerInfos.map(({ label, value, icon: Icon }, index) => (
            <div key={index}>
              <span className="w-fit flex flex-row items-start gap-2">
                <Icon className="md:inline-block size-6 text-center mx-auto" />
                <p className="md:inline-block w-fit text-[17px]">{`${label} : ${value}`}</p>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg text-slate-700 font-semibold text-center">
          خدمات قابل ارائه
        </h2>

        <Services services={servicesAvailable?.map((s) => s.name) || []} />
      </div>

      <div className="space-y-4">
        <h2 className="text-lg text-slate-700 font-semibold text-center">
          مقالات
        </h2>

        <CenterBlogsSlider centerId={center.id} />
      </div>

      <div className="space-y-4">
        <h2 className="text-lg text-slate-700 font-semibold text-center">
          پزشکان
        </h2>

        <div className="p-2 border border-gray-300 rounded-sm">
          <DoctorCard doctors={centerData.centerDoctors} />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg text-slate-700 font-semibold text-center">
          بیوگرافی
        </h2>
        <p className="rounded-xl bg-gray-100 text-gray-600 text-justify px-7 py-5">
          {center.bio}
        </p>
      </div>

      <div className="space-y-4">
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
    </>
  );
};
