import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Divider, Skeleton } from "@mui/material";

import { isToday } from "@/lib/isToday";
import { ToShamsiDate } from "@/lib/dateTimeHelper";

import { Stars } from "@/common/ui/stars";
import { ButtonUI } from "@/common/ui/buttonUI";

import { ReserveTime } from "./reserveTime";

import { ICONS } from "@/constants/icons";
import {
  IWorkTypeICONS,
  WorkTypeICONS,
  CenterOwnershipTypes,
} from "@/constants/enums";
import { IGetDoctorsResponse } from "@/modules/doctors/services/models/IGetDoctorsResponse";

interface DoctorItemProps {
  doctor: IGetDoctorsResponse["list"][number];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const DoctorItem = ({ doctor }: DoctorItemProps) => {
  const url = doctor.defaultCenterId
    ? `/doctors/${doctor.id}?centerId=${doctor.defaultCenterId}`
    : `/doctors/${doctor.id}`;

  return (
    <div className="border border-gray-200 rounded-xl py-3">
      {/* DoctorInfo */}
      <div className="flex flex-col md:flex-row items-start justify-between px-4.5">
        {/* DoctorImage and Infos */}
        <div className="w-full md:w-fit flex flex-col md:flex-row items-center md:items-start justify-start gap-3">
          <div className="!space-y-1">
            <div className="relative">
              <Image
                src={
                  doctor.picture
                    ? BASE_URL + doctor.picture
                    : "/images/doctorAvatar/men.png"
                }
                alt="doctor-img"
                width={100}
                height={100}
                unoptimized
              />
              {/* Render the Online indicator dynamically */}
              <span className="absolute bottom-0 right-1/5 translate-x-1/5 inline-block size-5 rounded-full bg-green-400" />
            </div>
            <div className="flex items-center justify-center">
              <Stars readOnly value={doctor.score.average} />
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start gap-4">
            <Link
              href={url}
              className="font-semibold text-slate-500 hover:text-slate-700 transition-colors text-xl"
            >
              {doctor.fullName}
            </Link>
            <h2 className="text-gray-400">
              {doctor.expertiseName} (
              {doctor.experienceYears.toLocaleString("fa")} سال تجربه)
            </h2>
            {/* <h4 className="text-sm text-gray-400 !space-x-1">
              <ICONS.ThumbsUp className="size-4 inline" />
              <p className="inline">
                پیشنهاد {doctor.score.average.toLocaleString("fa")} درصد کاربران
              </p>
            </h4> */}
            <p className="text-gray-500 text-center">
              نزدیکترین نوبت حضوری:
              {doctor.appointment ? (
                <>
                  <span>
                    {ToShamsiDate(doctor.appointment.nextAvailableAppointment)}
                  </span>
                  {isToday(
                    new Date(doctor.appointment.nextAvailableAppointment),
                  ) ? (
                    <span className="inline-block text-green-500 mr-1">
                      ( نوبت امروز )
                    </span>
                  ) : null}
                </>
              ) : (
                <span> نامشخص</span>
              )}
            </p>
          </div>
        </div>

        <div className="w-full md:w-fit flex flex-col md:justify-between items-center md:items-end min-h-20 md:min-h-28 gap-5 md:gap-0 pt-5 md:pt-0">
          <div className="flex items-center justify-center gap-2">
            <ButtonUI className="!bg-gray-100 !text-gray-400 hover:!bg-gray-100 hover:!text-gray-700 !transition-colors !ease-in-out duration-300 !min-w-fit !p-1 !shadow-none !rounded-lg">
              <ICONS.Location className="size-5" />
            </ButtonUI>
            <p className="bg-gray-100 text-gray-500 p-0.5 px-3 shadow-none rounded-lg">
              نزدیک ترین مرکز به شما
            </p>
          </div>

          {/* ContactType */}
          <div className="flex items-center justify-center flex-wrap gap-5">
            {doctor.workTypes.map((c) => {
              const Icon = WorkTypeICONS[c.icon.trim() as IWorkTypeICONS];
              return (
                <div
                  key={c.name}
                  className="inline-flex items-start gap-2 text-gray-500"
                >
                  {Icon ? <Icon className="size-5" /> : null} {c.name}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Divider className="!w-full md:!mb-2.5" />

      {/* Footer Card */}
      <div className="flex flex-col md:flex-row items-center justify-between pl-2 pr-5 gap-2 md:gap-0">
        <span className="inline-flex items-center gap-2">
          <span className="p-1 bg-gray-100 text-gray-400 rounded-md">
            <ICONS.Location className="size-5 inline" />
          </span>
          <p className="inline text-gray-500">
            آدرس:
            <span className="text-gray-700 mr-1.5">
              {doctor.address.province &&
              doctor.address.city &&
              doctor.address.addressLine
                ? `${doctor.address.province}، ${doctor.address.city}، ${doctor.address.addressLine}`
                : "ثبت نشده"}
            </span>
          </p>
        </span>
        <div className="w-full max-w-full md:max-w-[260px] flex flex-col md:flex-row items-center justify-center gap-2">
          <ReserveTime
            doctorId={doctor.id}
            // doctorName={doctor.fullName}
            doctor={{
              id: doctor.id,
              name: doctor.fullName,
              centers: [
                {
                  id: 1,
                  name: "مرکز درمانگاهی تسکین",
                  centerType: CenterOwnershipTypes.PrivateOffice,
                  departments: [
                    {
                      id: 3,
                      name: "Dev Dep 3",
                    },
                    {
                      id: 16,
                      name: "رادیولوژی1",
                    },
                    {
                      id: 51,
                      name: "t5es",
                    },
                    {
                      id: 72,
                      name: "آزمایشگاه",
                    },
                  ],
                },
              ],
            }}
          />
          <Link
            href={`/onlineConsultation/${doctor.id}`}
            className="block w-full lg:inline"
          >
            <ButtonUI className="w-full md:w-auto !bg-primary-dark hover:!bg-primary !text-base !px-5 !py-2">
              مشاوره آنلاین
            </ButtonUI>
          </Link>
        </div>
      </div>
    </div>
  );
};

export const DoctorItemSkeleton = () => (
  <div className="border border-gray-200 rounded-xl py-3">
    {/* DoctorInfo */}
    <div className="flex flex-col md:flex-row items-start justify-between px-4.5">
      {/* DoctorImage and Infos */}
      <div className="w-full md:w-fit flex flex-col md:flex-row items-center md:items-start justify-start gap-3">
        <div className="space-y-0.5">
          <div className="relative">
            <Skeleton variant="circular" className="!size-[100px]" />
          </div>
          <div className="flex items-center justify-center">
            <Skeleton variant="rectangular" className="!w-24 !h-5 rounded-sm" />
          </div>
        </div>

        <div className="flex flex-col items-center md:items-start gap-5">
          <Skeleton
            variant="rectangular"
            className="!w-[120px] !h-6 rounded-sm"
          />
          <Skeleton variant="rectangular" className="!w-20 rounded-sm" />
          <Skeleton variant="rectangular" className="!w-56 !h-6 rounded-sm" />
        </div>
      </div>

      <div className="w-full md:w-fit flex flex-col md:justify-between items-center md:items-end min-h-28 gap-5 md:gap-0 pt-5 md:pt-0.5">
        <div className="flex items-center justify-start gap-2">
          <Skeleton variant="rectangular" className="!size-6 !rounded-sm" />
          <Skeleton
            variant="rectangular"
            className="w-[172px] !h-6 !rounded-sm"
          />
        </div>

        {/* ContactType */}
        <div className="flex items-center justify-center flex-wrap gap-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton
              key={index}
              variant="rectangular"
              className="w-[78px] !h-7 rounded-sm"
            />
          ))}
        </div>
      </div>
    </div>

    <Divider className="!w-full !my-2.5" />

    {/* Footer Card */}
    <div className="flex flex-col md:flex-row items-center justify-between pl-2 pr-5 gap-2 md:gap-0">
      <div className="flex items-center gap-2">
        <Skeleton variant="rectangular" className="!size-7 rounded-sm" />

        <Skeleton variant="rectangular" className="!w-56 !h-7 rounded-sm" />
      </div>
      <div className="flex flex-col md:flex-row items-center justify-center gap-2">
        <Skeleton
          variant="rectangular"
          className="rounded-sm !w-[124px] !h-[38px]"
        />
        <Skeleton
          variant="rectangular"
          className="rounded-sm !w-[124px] !h-[38px]"
        />
      </div>
    </div>
  </div>
);
