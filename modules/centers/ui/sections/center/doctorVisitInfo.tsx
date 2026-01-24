import Image from "next/image";
import Link from "next/link";

import { toJalaliDate } from "@/lib/toJalaliDate";
import { getDoctorVisitInfo } from "@/modules/dashboard/services";

import { ReserveTime } from "@/modules/doctors/ui/components/reserveTime";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";

interface DoctorVisitInfoProps {
  centerId: number;
  selectedDoctor?: NonNullable<IGetCenterByIdResponse["centerDoctors"]>[number];
}

const VISIT_INFO_DAYS_COUNT = 30;
const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const DoctorVisitInfo = async ({
  centerId,
  selectedDoctor,
}: DoctorVisitInfoProps) => {
  if (!selectedDoctor) return null;

  const { id: doctorId, fullName, picture } = selectedDoctor;

  const visitInfo = await getDoctorVisitInfo({
    CenterId: centerId,
    DoctorId: doctorId,
    NextDay: VISIT_INFO_DAYS_COUNT,
  });
  if (!visitInfo) return null;

  const { appointment, callConsulation, services, textConsulation } = visitInfo;
  const appointmentDate = appointment.nextAppointment
    ? toJalaliDate(appointment.nextAppointment)
    : null;

  return (
    <div className="space-y-5">
      <div className="relative w-full flex flex-1 justify-center items-center gap-3 border border-gray-200 rounded-sm p-2">
        <p className="text-sm absolute -right-12 top-1/2 -translate-1/2">
          پزشک انتخاب شده :
        </p>
        <Link
          prefetch={false}
          href={`/doctors/${doctorId}`}
          className="flex items-center justify-center gap-2"
        >
          <div className="relative size-10 rounded-full overflow-hidden">
            <Image
              src={picture ? BASE_URL + picture : "/images/noProfile.png"}
              alt={fullName}
              fill
              unoptimized
            />
          </div>
          <p className="group-hover:underline">{`دکتر ${fullName}`}</p>
        </Link>
      </div>

      <div className="rounded-xl bg-gray-100 text-center flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-between gap-2 py-3 px-6">
        {appointmentDate ? (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <p className="text-sm text-gray-500">
                نزدیک ترین نوبت برای مراجعه جهت
              </p>
              <strong>{services[0].name}</strong>
            </div>

            <h1 className="text-lg font-semibold">{`${
              appointmentDate.dayName
            } ${(+appointmentDate.day).toLocaleString("fa-IR")} ${
              appointmentDate.monthName
            } ${appointmentDate.year} - ${appointmentDate.hour}:${
              appointmentDate.minute
            }`}</h1>
            <p className="text-sm text-gray-700">
              {`میانگین زمان انتظار تا ویزیت : ${(5).toLocaleString(
                "fa-IR"
              )} دقیقه`}
            </p>
          </div>
        ) : (
          <p className="text-sm text-gray-700">تاریخ مراجعه پزشک یافت نشد</p>
        )}
        <ReserveTime
          isAppointmentAvailable={appointment.isAppointmentAvailable}
          doctorId={+doctorId}
          centerId={+centerId}
          service={services[0]}
          date={appointment.nextAppointment}
          timeId={appointment.timeId}
          shiftId={appointment.shiftId}
          color="success"
        />
      </div>

      <div className="rounded-xl bg-rose-100 text-center flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-between gap-2 py-3 px-6">
        {appointmentDate ? (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <p className="text-sm text-gray-500">
                نزدیک ترین نوبت برای مراجعه جهت
              </p>
              <strong>{services[1].name}</strong>
            </div>

            <h1 className="text-lg font-semibold">{`${
              appointmentDate.dayName
            } ${(+appointmentDate.day).toLocaleString("fa-IR")} ${
              appointmentDate.monthName
            } ${appointmentDate.year} - ${appointmentDate.hour}:${
              appointmentDate.minute
            }`}</h1>
            <p className="text-sm text-gray-700">
              {`میانگین زمان انتظار تا ویزیت : ${(5).toLocaleString(
                "fa-IR"
              )} دقیقه`}
            </p>
          </div>
        ) : (
          <p className="text-sm text-gray-700">تاریخ مراجعه پزشک یافت نشد</p>
        )}
        <ReserveTime
          isAppointmentAvailable={
            appointment.isAppointmentAvailable ||
            Boolean(callConsulation?.isAvailable)
          }
          doctorId={+doctorId}
          centerId={+centerId}
          service={services[1]}
          date={appointment.nextAppointment}
          timeId={appointment.timeId}
          shiftId={appointment.shiftId}
          color="error"
        />
      </div>

      <div className="rounded-xl bg-amber-100 text-center flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-between gap-2 py-3 px-6">
        {appointmentDate ? (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <p className="text-sm text-gray-500">
                نزدیک ترین نوبت برای مراجعه جهت
              </p>
              <strong>{services[2].name}</strong>
            </div>

            <h1 className="text-lg font-semibold">{`${
              appointmentDate.dayName
            } ${(+appointmentDate.day).toLocaleString("fa-IR")} ${
              appointmentDate.monthName
            } ${appointmentDate.year} - ${appointmentDate.hour}:${
              appointmentDate.minute
            }`}</h1>
            <p className="text-sm text-gray-700">
              {`میانگین زمان انتظار تا ویزیت : ${(5).toLocaleString(
                "fa-IR"
              )} دقیقه`}
            </p>
          </div>
        ) : (
          <p className="text-sm text-gray-700">تاریخ مراجعه پزشک یافت نشد</p>
        )}
        <ReserveTime
          isAppointmentAvailable={
            appointment.isAppointmentAvailable ||
            Boolean(textConsulation?.isAvailable)
          }
          doctorId={+doctorId}
          centerId={+centerId}
          service={services[2]}
          date={appointment.nextAppointment}
          timeId={appointment.timeId}
          shiftId={appointment.shiftId}
          color="warning"
        />
      </div>
    </div>
  );
};
