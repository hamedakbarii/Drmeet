import Image from "next/image";

import { toPersianDigits } from "@/lib/dateTimeHelper";
import { Stars } from "@/common/ui/stars";
import { ICONS } from "@/constants/icons";

import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface DoctorInfoProps {
  doctor: IGetDoctorByIdResponse;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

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
      id: 2,
      label: "تخصص",
      value: doctor.expertiseName || "ثبت نشده",
      icon: ICONS.Knowledge,
    },
    {
      id: 3,
      label: "مراکز درمانی",
      value: doctor.centers?.map((c) => c.name).join("، ") || "ثبت نشده",
      icon: ICONS.Hospital,
    },
    {
      id: 4,
      label: "منطقه فعالیت",
      value:
        doctor.address?.province &&
        doctor.address?.city &&
        doctor.address?.addressLine
          ? `${doctor.address.province}، ${doctor.address.city}، ${doctor.address.addressLine}`
          : "ثبت نشده",
      icon: ICONS.Location,
    },
    {
      id: 5,
      label: "تعداد نظرات",
      value: toPersianDigits(doctor.commentCount),
      icon: ICONS.Chat,
    },
    {
      id: 6,
      label: "سابقه طبابت",
      value: doctor.experienceYears
        ? `${toPersianDigits(doctor.experienceYears)} سال`
        : "ثبت نشده",
      icon: ICONS.Clock,
    },
  ];

  return (
    <section dir="rtl" className="h-fit w-full lg:col-span-2">
      <div className="w-full bg-white border border-gray-100 rounded-2xl shadow-sm p-5 md:p-7 space-y-7">
        {/* Doctor Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="relative shrink-0">
            <div className="size-24 md:size-28 rounded-full overflow-hidden ring-4 ring-blue-50 border border-blue-100">
              <Image
                src={
                  doctor.picture
                    ? BASE_URL + doctor.picture
                    : "/images/doctorAvatar/men.png"
                }
                alt={doctor.fullName}
                width={112}
                height={112}
                unoptimized
                className="w-full h-full object-cover"
              />
            </div>

            <span className="absolute bottom-1 left-1 size-4 bg-green-500 border-[3px] border-white rounded-full" />
          </div>

          <div className="flex-1 min-w-0 text-center sm:text-right space-y-3">
            <div className="space-y-1">
              <h2 className="text-lg md:text-xl font-bold text-gray-800">
                {doctor.fullName}
              </h2>

              <p className="text-sm text-gray-500">
                {doctor.expertiseName || "تخصص ثبت نشده"}
              </p>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-2">
              <Stars readOnly value={doctor.score?.average ?? 0} />

              <span className="text-xs text-gray-400">
                ({toPersianDigits(doctor.commentCount)} نظر)
              </span>
            </div>

            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-medium px-3 py-2 rounded-lg">
                <ICONS.User className="size-4" />
                {toPersianDigits(doctor.monthlyVisitCount || 0)}
                <span>ویزیت ماهانه</span>
              </span>

              <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-medium px-3 py-2 rounded-lg">
                <span className="size-2 rounded-full bg-green-500" />
                پزشک فعال
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100" />

        {/* Doctor Information */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-gray-700">اطلاعات پزشک</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {doctorInfos.map(({ id, label, value, icon: Icon }) => (
              <div
                key={id}
                className={`flex items-start gap-3 p-3.5 bg-gray-50 hover:bg-blue-50/60 rounded-xl transition-colors ${
                  id === 3 || id === 4 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="size-10 shrink-0 flex items-center justify-center rounded-lg bg-white border border-gray-100 text-blue-600">
                  <Icon className="size-5" />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-xs text-gray-400">{label}</p>

                  <p className="text-sm font-medium text-gray-700 leading-6 break-words">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
