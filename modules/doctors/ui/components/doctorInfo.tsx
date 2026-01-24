import Image from "next/image";

import { toPersianDigits } from "@/lib/dateTimeHelper";

import { TooltipUI } from "@/common/ui/tooltipUI";
import { Services } from "@/common/ui/services";
import { Stars } from "@/common/ui/stars";

import { DoctorBlogsSlider } from "./doctorBlogsSlider";
import { Bar } from "../../../../common/ui/bar";
import { Commnets } from "./commnets";

import { ICONS } from "@/constants/icons";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface DoctorInfoProps {
  doctor: IGetDoctorByIdResponse;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const DoctorInfo = ({ doctor }: DoctorInfoProps) => {
  const doctorInfos = [
    {
      id: 1,
      label: "شماره نظام پزشکی",
      value: doctor.numberMedicalSystem
        ? toPersianDigits(doctor.numberMedicalSystem)
        : "ثبت نشده",
      icon: ICONS.IdCard,
    },
    {
      id: 3,
      label: "مدرک تحصیلی",
      // value: doctor.degree || "ثبت نشده",
      value: "ثبت نشده",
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
        doctor.address &&
        doctor.address.province &&
        doctor.address.city &&
        doctor.address.addressLine
          ? `${doctor.address.province}، ${doctor.address.city}، ${doctor.address.addressLine}`
          : "ثبت نشده",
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
      value:
        doctor.experienceYears.toLocaleString("fa-IR") ||
        (4).toLocaleString("fa-IR"),
      icon: ICONS.Clock,
    },
  ];

  const survey = [
    {
      title: "برخورد مناسب",
      score: doctor.score?.behaviorScoreAverage ?? 0,
    },
    {
      title: "کیفیت درمان",
      score: doctor.score?.treatmentQualityScoreAverage ?? 0,
    },
    {
      title: "صرفه اقتصادی",
      score: doctor.score?.economicEfficiencyScoreAverage ?? 0,
    },
    {
      title: "بهبودی بیمار",
      score: doctor.score?.recoveryScoreAverage ?? 0,
    },
  ];

  return (
    <section className="col-span-1 lg:col-span-2 h-full max-h-fit space-y-10 lg:space-y-20">
      <div className="bg-gray-100 rounded-xl p-2 space-y-3">
        <div className="flex justify-between sm:justify-start sm:px-0 sm:gap-5 px-10">
          <div className="!space-y-2 w-fit">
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
            </div>
            <div className="flex items-center justify-center">
              <Stars readOnly={true} value={doctor.score?.average ?? 0} />
            </div>
          </div>
          <div className="space-y-2">
            <p className="w-fit text-gray-50 text-sm bg-[#0095de] rounded-full px-3 py-1.5">
              {doctor.expertiseName || "ثبت نشده"}
            </p>
            <p className="font-semibold">{doctor.fullName}</p>
            <p className="text-gray-500">{doctor.expertiseName}</p>
            <TooltipUI title="تعداد ویزیت ماه" className="size-fit">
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
        <Services
          services={doctor.availableServices?.map((s) => s.name) || []}
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-lg text-slate-700 font-semibold text-center">
          مقالات
        </h2>

        <DoctorBlogsSlider doctorId={doctor.id} />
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
        <h2 className="font-semibold text-slate-700">{`نظرات در مورد دکتر ${doctor.fullName}`}</h2>

        {survey.map((s, index) => (
          <div key={index}>
            <div className="flex items-center justify-between text-base px-2 space-y-1">
              <p>{s.title}</p>
              <p>{s.score.toLocaleString("fa-IR")}%</p>
            </div>
            <Bar value={s.score} variant="success" />
          </div>
        ))}
      </div>
      <Commnets
        doctorId={doctor.id}
        headerTitle="لطفا تجربه درمان خود را از ویزیت پزشک بنویسید:"
        headerSubtitle="کیفیت درمان، مدت زمان درمان، دارو های مصرفی و نحوه برخورد پزشک"
      />
    </section>
  );
};
