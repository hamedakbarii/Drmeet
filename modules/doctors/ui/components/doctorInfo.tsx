import Image from "next/image";

import { toPersianDigits } from "@/lib/dateTimeHelper";
import { cn } from "@/lib/cn";

import { TooltipUI } from "@/common/ui/tooltipUI";

import { Commnets } from "./commnets";
import { DoctorBlogsSlider } from "./doctorBlogsSlider";
import { DoctorRate } from "./doctorRate";

import { ICONS } from "@/constants/icons";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface DoctorInfoProps {
  doctor: IGetDoctorByIdResponse;
}

export const DoctorInfo = ({ doctor }: DoctorInfoProps) => {
  const doctorInfos = [
    {
      id: 1,
      label: "شماره نظام پزشکی",
      value: doctor.numberMedicalSystem
        ? toPersianDigits(doctor.numberMedicalSystem)
        : "مشخص نشده",
      icon: ICONS.IdCard,
    },
    {
      id: 3,
      label: "مدرک تحصیلی",
      value: doctor.degree || "مشخص نشده",
      icon: ICONS.Knowledge,
    },
    {
      id: 4,
      label: "مراکز درمانی",
      value: doctor.centers.map((c) => c.name).join("، "),
      icon: ICONS.Hospital,
    },
    {
      id: 6,
      label: "منطقه",
      value:
        doctor.address.province &&
        doctor.address.city &&
        doctor.address.addressLine
          ? `${doctor.address.province}، ${doctor.address.city}، ${doctor.address.addressLine}`
          : "مشخص نشده",
      icon: ICONS.Location,
    },
    {
      id: 5,
      label: "تعداد نظرات ثبت شده",
      value:
        toPersianDigits(doctor.commentCount) || (300).toLocaleString("fa-IR"),
      icon: ICONS.Chat,
    },
    {
      id: 2,
      label: "سابقه طبابت",
      value: doctor.experienceYears || (4).toLocaleString("fa-IR"),
      icon: ICONS.Clock,
    },
  ];

  return (
    <section className="col-span-1 lg:col-span-2 h-full max-h-fit space-y-10">
      <div className="bg-gray-100 rounded-xl p-2 space-y-3">
        <div className="flex justify-between sm:justify-start sm:px-0 sm:gap-5 px-10">
          <div className="!space-y-2 w-fit">
            <div className="relative">
              <Image
                src={
                  doctor.picture
                    ? "data:image/png;base64," + doctor.picture
                    : "/images/doctorAvatar/men.png"
                }
                alt="doctor-img"
                width={100}
                height={100}
              />
            </div>
            <div className="flex items-center justify-center">
              <DoctorRate doctorId={doctor.id} score={doctor.score} />
            </div>
          </div>
          <div className="space-y-2">
            <p className="w-fit text-gray-50 text-sm bg-[#0095de] rounded-full px-3 py-1.5">
              {doctor.expertiseName || "مشخص نشده"}
            </p>
            <p className="font-semibold">{doctor.fullName}</p>
            <p className="text-gray-500">{doctor.expertiseName}</p>
            <TooltipUI title="تعداد ویزیت ماه">
              <span className="flex items-center justify-start gap-1">
                <ICONS.User className="size-5" />
                <p className="text-lg">
                  {toPersianDigits(doctor.monthlyVisitCount || 10)}
                </p>
              </span>
            </TooltipUI>
          </div>
        </div>

        <div className="space-y-1 ">
          {doctorInfos.map(({ id, label, value, icon: Icon }) => (
            <div key={id}>
              <span className="text-gray-600 text-center">
                <Icon className="md:inline-block size-6 text-center mx-auto md:ml-2" />
                <p className="md:inline-block text-[17px]">{`${label} : ${value}`}</p>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg text-slate-700 font-semibold text-center">
          خدمات قابل ارائه
        </h2>
        <div className="flex flex-wrap items-center justify-start gap-3">
          {doctor.availableServices?.map((s) => (
            <p
              key={s.id}
              className={cn(
                "bg-sky-600 text-gray-50 text-sm rounded-lg min-w-[100px] text-center px-4 py-2",
                !s.status && "!opacity-50"
              )}
            >
              {s.name}
            </p>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg text-slate-700 font-semibold text-center">
          مقالات
        </h2>

        <DoctorBlogsSlider doctorId={doctor.id} authorName={doctor.fullName} />
      </div>

      <div className="space-y-4">
        <h2 className="text-lg text-slate-700 font-semibold text-center">
          بیوگرافی
        </h2>
        <div className="rounded-xl bg-gray-100 text-gray-600 text-justify px-7 py-5">
          {doctor.bio || "اطلاعاتی ثبت نشده است"}
        </div>
      </div>

      <div className="border border-gray-200 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-slate-700">نظرات در مورد</h2>

        {/* {doctor.survey.map((s) => (
          <div key={s.id}>
            <div className="flex items-center justify-between text-base px-2 space-y-1">
              <p>{s.title}</p>
              <p>{s.score.toLocaleString("fa-IR")}%</p>
            </div>
            <Bar value={s.score} />
          </div>
        ))} */}
      </div>

      <Commnets
        id={doctor.id}
        headerTitle="لطفا تجربه درمان خود را از ویزیت پزشک بنویسید:"
        headerSubtitle="کیفیت درمان، مدت زمان درمان، دارو های مصرفی و نحوه برخورد پزشک"
      />
    </section>
  );
};
