import Image from "next/image";
import Link from "next/link";

import { toJalaliDate } from "@/lib/toJalaliDate";
import { getDoctorVisitInfo } from "@/modules/dashboard/services";

import { ButtonUI } from "@/common/ui/buttonUI";
import { ReserveTime } from "@/modules/doctors/ui/components/reserveTime";

import DoctorDepartmentsButton from "./doctorDepartmentsButton";
import ServicesButton from "@/modules/doctors/ui/components/serviceButton";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";

interface DoctorVisitInfoProps {
  centerId: number;
  selectedDoctor?: NonNullable<IGetCenterByIdResponse["centerDoctors"]>[number];
  departmentId?: string;
  serviceId?: string;
}

const VISIT_INFO_DAYS_COUNT = 30;
const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const DoctorVisitInfo = async ({
  centerId,
  selectedDoctor,
  departmentId,
  serviceId,
}: DoctorVisitInfoProps) => {
  if (!selectedDoctor) return null;

  const { id: doctorId, fullName, picture, departmentsInfo } = selectedDoctor;

  if (!departmentId)
    return (
      <div className="space-y-5">
        <div className="space-y-5">
          <h3 className="text-lg lg:text-base text-slate-700 font-semibold text-center">
            بخش
          </h3>
          <DoctorDepartmentsButton
            activeDepartment={departmentId}
            departments={departmentsInfo}
          />
        </div>
        <div className="relative w-full flex flex-1 justify-center items-center gap-3 border border-gray-200 rounded-sm p-2">
          <p className="text-sm absolute -right-12 top-1/2 -translate-1/2">
            پزشک انتخاب شده :
          </p>
          <Link
            prefetch={false}
            href={`/doctors/${doctorId}`}
            className="flex items-center justify-center gap-2 group"
          >
            <div className="relative size-10 rounded-full overflow-hidden">
              <Image
                src={picture ? BASE_URL + picture : "/images/noProfile.png"}
                alt={fullName}
                fill
              />
            </div>
            <p className="group-hover:underline">{`دکتر ${fullName}`}</p>
          </Link>
        </div>
      </div>
    );

  const visitInfo = await getDoctorVisitInfo({
    CenterId: centerId,
    DoctorId: doctorId,
    DepartmentId: +departmentId,
    NextDay: VISIT_INFO_DAYS_COUNT,
  });

  const appointmentDate = visitInfo
    ? toJalaliDate(visitInfo.appointment.nextAppointment || new Date())
    : null;

  return (
    <div className="space-y-5">
      <div className="space-y-5">
        <h3 className="text-lg lg:text-base text-slate-700 font-semibold text-center">
          بخش
        </h3>
        <DoctorDepartmentsButton
          activeDepartment={departmentId}
          departments={departmentsInfo}
        />
      </div>

      {visitInfo && (
        <div className="space-y-5">
          <h3 className="text-lg lg:text-base text-slate-700 font-semibold text-center">
            خدمات
          </h3>
          <ServicesButton
            activeService={serviceId}
            services={visitInfo.services}
          />
        </div>
      )}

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
            />
          </div>
          <p className="group-hover:underline">{`دکتر ${fullName}`}</p>
        </Link>
      </div>

      <div className="rounded-xl bg-gray-100 text-center flex items-center justify-between py-3 px-6">
        <div className="space-y-2">
          <p className="text-sm text-gray-500">نزدیک ترین نوبت برای مراجعه</p>
          {appointmentDate && (
            <h1 className="text-lg font-semibold">{`${
              appointmentDate.dayName
            } ${(+appointmentDate.day).toLocaleString("fa-IR")} ${
              appointmentDate.monthName
            } ${appointmentDate.year} - ${appointmentDate.hour}:${
              appointmentDate.minute
            }`}</h1>
          )}
          <p className="text-sm text-gray-700">
            {`میانگین زمان انتظار تا ویزیت : ${(5).toLocaleString(
              "fa-IR"
            )} دقیقه`}
          </p>
        </div>

        {visitInfo && serviceId && (
          <ReserveTime
            serviceId={+serviceId}
            isAppointmentAvailable={
              visitInfo.appointment.isAppointmentAvailable
            }
            doctorId={+doctorId}
            centerId={centerId}
            date={visitInfo.appointment.nextAppointment}
            shiftId={visitInfo.appointment.shiftId}
            timeId={visitInfo.appointment.timeId}
          />
        )}
      </div>
      <div className="rounded-xl bg-gray-100 text-center space-y-2 flex items-center justify-between py-3 px-6">
        <div className="text-base text-gray-500 flex items-center justify-between gap-2">
          <h3>مبلغ مشاوره متنی:</h3>
          <p className="font-semibold text-slate-700">
            {`${(visitInfo?.textConsulation?.price || 0).toLocaleString(
              "fa"
            )} ريال`}
          </p>
        </div>
        {visitInfo?.textConsulation?.isAvailable ? (
          <Link href={`/chat/${doctorId}`}>
            <ButtonUI className="!bg-sky-600 hover:!bg-sky-500 !text-sm !p-2.5 !rounded-xl">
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
      {visitInfo?.callConsulation && (
        <div className="rounded-xl bg-gray-100 text-center space-y-2 flex items-center justify-between py-3 px-6">
          <div className="text-base text-gray-500 flex items-center justify-between gap-2">
            <h3>مبلغ مشاوره تلفنی</h3>
            <p className="font-semibold text-slate-700">
              {visitInfo.callConsulation
                ? `${visitInfo.callConsulation?.price.toLocaleString(
                    "fa-IR"
                  )} ريال`
                : "نا مشخص"}
            </p>
          </div>
          {visitInfo.callConsulation?.isAvailable ? (
            <Link href={`/chat/${doctorId}`}>
              <ButtonUI className="!bg-pink-600 hover:!bg-pink-500 !text-sm !p-2.5 !rounded-xl">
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
    </div>
  );
};
