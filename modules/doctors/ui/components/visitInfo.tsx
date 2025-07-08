import Link from "next/link";
import { ButtonUI } from "@/components/ui/buttonUI";

import { toJalaliDate } from "@/lib/toJalaliDate";

import { ICONS } from "@/constants/icons";
import { MapProvider } from "@/components/providers/mapProvider";
import { IGetDoctorByIdResponse } from "@/services/doctors/models/IGetDoctorByIdResponse";

interface VisitInfoProps {
  doctor: IGetDoctorByIdResponse;
}

export const VisitInfo = ({ doctor }: VisitInfoProps) => {
  const { dayName, year, monthName, hour, minute, day } = toJalaliDate(
    new Date(doctor.birthDate)
  );

  // TODO: Bind cards with real values
  return (
    <section className="col-span-1 h-full max-h-fit space-y-5">
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">نزدیک ترین نوبت برای مراجعه</p>
        <h1 className="text-2xl font-semibold">{`${dayName} ${(+day).toLocaleString(
          "fa-IR"
        )} ${monthName} ${year} - ${hour}:${minute}`}</h1>
        <p className="text-lg text-gray-700">
          {`میانگین زمان انتظار تا ویزیت : ${doctor.gender.toLocaleString(
            "fa-IR"
          )} دقیقه`}
        </p>

        {/* TODO: Add proper link */}
        <Link href={`/reserveTime/${doctor.id}`}>
          <ButtonUI className="!bg-green-600 hover:!bg-green-500 !text-base !px-4 !py-2 !rounded-xl !mt-5">
            دریافت نوبت
          </ButtonUI>
        </Link>
      </div>

      <Link href={`/help`} className="inline-block w-full">
        <ButtonUI
          fullWidth
          className="!bg-sky-600 hover:!bg-sky-500 !text-lg !p-3 !rounded-xl"
        >
          فایل آموزش نحوه دریافت نوبت
        </ButtonUI>
      </Link>

      <div className="rounded-xl px-14 py-10 bg-gray-100 text-center space-y-2">
        <div className="text-lg text-gray-500 flex items-center justify-between">
          <h3>مبلغ مشاوره متنی</h3>
          <p className="font-semibold text-slate-700">
            {`${(+doctor.gender).toLocaleString("fa")} ريال`}
          </p>
        </div>

        <Link href={`/chat/${doctor.id}`}>
          <ButtonUI className="!bg-sky-600 hover:!bg-sky-500 !text-sm !p-3 !rounded-xl !mt-5">
            مشاوره متنی
          </ButtonUI>
        </Link>
      </div>

      <div className="rounded-xl px-14 py-10 bg-gray-100 text-center space-y-2">
        <div className="text-lg text-gray-500 flex items-center justify-between">
          <h3>مبلغ مشاوره تلفنی</h3>
          <p className="font-semibold text-slate-700">
            {`${(+doctor.mobile).toLocaleString("fa")} ريال`}
          </p>
        </div>

        <Link href={`/chat/${doctor.id}`}>
          <ButtonUI className="!bg-pink-600 hover:!bg-pink-500 !text-sm !p-3 !rounded-xl !mt-5">
            مشاوره تلفنی
          </ButtonUI>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-0 rounded-xl p-3 bg-[#ffa8a8] space-x-2">
        <span className="inline-block w-fit rounded-full bg-gray-100/80 p-2">
          <ICONS.Location className="size-7" />
        </span>
        <h4 className="text-slate-700 text-ellipsis">{doctor.bio}</h4>
      </div>

      {/* TODO: Add Map */}
      <div className="flex h-[300px] z-0">
        <MapProvider
          coordination={{
            lat: doctor.gender,
            lng: doctor.gender,
          }}
        />
      </div>

      {/* TODO: Check if user is loggedIn */}
      <div className="rounded-xl px-14 py-10 bg-gray-100 text-center space-y-8">
        <p className="text-gray-600">
          آیا این پزشک را به دیگران پیشنهاد می دهید ؟
        </p>
        <span className="flex flex-row items-center justify-center gap-5">
          <ButtonUI className="!bg-green-600 hover:!bg-green-500 !shadow-none !rounded-lg !text-base !px-10 !py-2">
            بله
          </ButtonUI>
          <ButtonUI className="!bg-rose-600 hover:!bg-rose-500 !shadow-none !rounded-lg !text-base !px-10 !py-2">
            خیر
          </ButtonUI>
        </span>
      </div>
    </section>
  );
};
