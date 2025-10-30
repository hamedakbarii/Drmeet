import Link from "next/link";

import { getUserType } from "@/app/_actions/getUserType";

import { AuthCheck } from "@/common/ui/authCheck";
import { ButtonUI } from "@/common/ui/buttonUI";
import { MapUI } from "@/common/ui/map";

import { ReserveTime } from "./reserveTime";
import { SuggestDoctor } from "./suggestDoctor";
import { DoctorResumeSection } from "../sections/doctorSections/doctorResumeSection";

import { ICONS } from "@/constants/icons";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import { User } from "@/constants/enums/user";

interface VisitInfoProps {
  doctor: IGetDoctorByIdResponse;
}

export const VisitInfo = async ({ doctor }: VisitInfoProps) => {
  const userType = await getUserType();

  // const { dayName, year, monthName, hour, minute, day } = toJalaliDate(
  //   new Date(doctor.birthDate)
  // );

  return (
    <section className="col-span-1 h-full max-h-fit space-y-5">
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">نزدیک ترین نوبت برای مراجعه</p>
        {/* <h1 className="text-2xl font-semibold">{`${dayName} ${(+day).toLocaleString(
          "fa-IR"
        )} ${monthName} ${year} - ${hour}:${minute}`}</h1> */}
        <p className="text-lg text-gray-700">
          {`میانگین زمان انتظار تا ویزیت : ${(
            doctor.gender || 5
          ).toLocaleString("fa-IR")} دقیقه`}
        </p>

        {userType !== User.Center && <ReserveTime doctorId={doctor.id} />}

        {/* <ReserveTime
          doctor={{
            id: doctor.id,
            name: doctor.fullName,
            centers: doctor.centers,
          }}
        /> */}
      </div>

      <Link href={`/help`} className="inline-block w-full">
        <ButtonUI
          fullWidth
          className="!bg-sky-600 hover:!bg-sky-500 !text-lg !p-3 !rounded-xl"
        >
          فایل آموزش نحوه دریافت نوبت
        </ButtonUI>
      </Link>

      <div className="rounded-xl bg-gray-100 text-center space-y-2 flex items-center justify-between py-3 px-6">
        <div className="text-base text-gray-500 flex items-center justify-between gap-2">
          <h3>مبلغ مشاوره متنی</h3>
          <p className="font-semibold text-slate-700">
            {doctor.textConsultation
              ? `${doctor.textConsultation.price.toLocaleString("fa")} ريال`
              : "نا مشخص"}
          </p>
        </div>
        {doctor.textConsultation?.isAvailable ? (
          <Link href={`/chat/${doctor.id}`}>
            <ButtonUI className="!bg-sky-600 hover:!bg-sky-500 !text-sm !p-3 !rounded-xl !mt-5">
              مشاوره متنی
            </ButtonUI>
          </Link>
        ) : (
          <button
            disabled
            className="!bg-sky-600 hover:!bg-sky-500 disabled:text-gray-100/70 disabled:!bg-sky-600/30 !cursor-not-allowed !text-sm !p-2.5 !rounded-xl"
          >
            مشاوره متنی
          </button>
        )}
      </div>
      {doctor.onlineVisit && (
        <div className="rounded-xl bg-gray-100 text-center space-y-2 flex items-center justify-between py-3 px-6">
          <div className="text-base text-gray-500 flex items-center justify-between gap-2">
            <h3>مبلغ مشاوره تلفنی</h3>
            <p className="font-semibold text-slate-700">
              {doctor.telephoneConsultation
                ? `${doctor.telephoneConsultation?.price.toLocaleString(
                    "fa-IR"
                  )} ريال`
                : "نا مشخص"}
            </p>
          </div>
          {doctor.telephoneConsultation?.isAvailable ? (
            <Link href={`/chat/${doctor.id}`}>
              <ButtonUI className="!bg-pink-600 hover:!bg-pink-500 !text-sm !p-3 !rounded-xl !mt-5">
                مشاوره تلفنی
              </ButtonUI>
            </Link>
          ) : (
            <button
              disabled
              className="!bg-pink-600 hover:!bg-pink-500 disabled:text-gray-100/70 disabled:!bg-pink-600/30 disabled:!cursor-not-allowed !text-sm !p-3 !rounded-xl !mt-5"
            >
              مشاوره تلفنی
            </button>
          )}
        </div>
      )}

      {(doctor.address &&
        doctor.address.province &&
        doctor.address.city &&
        doctor.address.addressLine && (
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-0 rounded-xl p-3 bg-[#ffa8a8] space-x-2">
            <span className="inline-block w-fit rounded-full bg-gray-100/80 p-2">
              <ICONS.Location className="size-7" />
            </span>
            <h4 className="text-slate-700 text-ellipsis">
              {`${doctor.address.province}، ${doctor.address.city}، ${doctor.address.addressLine}`}
            </h4>
          </div>
        )) ||
        null}

      {(doctor.address &&
        doctor.address.longitude &&
        doctor.address.latitude && (
          <div className="flex items-center justify-center h-[300px] z-0 border border-gray-300 rounded-sm">
            <MapUI
              coordination={{
                lat: doctor.address.latitude || 1,
                lng: doctor.address.longitude || 2,
              }}
            />
          </div>
        )) ||
        null}
      <AuthCheck>
        <SuggestDoctor />
      </AuthCheck>

      <DoctorResumeSection doctor={doctor} />
    </section>
  );
};
