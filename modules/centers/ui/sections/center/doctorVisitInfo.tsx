import Image from "next/image";
import Link from "next/link";

import { toJalaliDate } from "@/lib/toJalaliDate";
import { getDoctorVisitInfo } from "@/modules/dashboard/services";
import { cn } from "@/lib/cn";

import { ReserveTime } from "@/modules/doctors/ui/components/reserveTime";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";
import { IGetDoctorVisitInfoResponse } from "@/modules/dashboard/services/models/IGetDoctorVisitInfoResponse";

interface DoctorVisitInfoProps {
  centerId: number;
  selectedDoctor?: NonNullable<IGetCenterByIdResponse["centerDoctors"]>[number];
}
type IService = IGetDoctorVisitInfoResponse["services"][number];

const VISIT_INFO_DAYS_COUNT = 30;
const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

enum Services {
  Visit = 1,
  Call,
  Text,
}

const ServicesStyle = {
  [Services.Visit]: {
    backgroundColor: "bg-gray-100",
    color: "success",
  },
  [Services.Call]: {
    backgroundColor: "bg-rose-100",
    color: "error",
  },
  [Services.Text]: {
    backgroundColor: "bg-amber-100",
    color: "warning",
  },
} as const;

export const DoctorVisitInfo = async ({
  centerId,
  selectedDoctor,
}: DoctorVisitInfoProps) => {
  if (!selectedDoctor)
    return (
      <p className="flex flex-1 justify-center items-center gap-3 border border-gray-200 rounded-sm py-10">
        ابتدا یک پزشک جهت مشاهده اطلاعات رزرو وقت انتخاب شود
      </p>
    );

  const { id: doctorId, fullName, picture } = selectedDoctor;

  const visitInfo = await getDoctorVisitInfo({
    CenterId: centerId,
    DoctorId: doctorId,
    NextDay: VISIT_INFO_DAYS_COUNT,
  });
  if (!visitInfo) return null;

  const { services } = visitInfo;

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

      {services.map((s) => (
        <ServiceItem
          key={s.id}
          centerId={Number(centerId)}
          doctorId={doctorId}
          service={s}
          visitInfo={visitInfo}
        />
      ))}
    </div>
  );
};

const ServiceItem = ({
  service,
  visitInfo,
  doctorId,
  centerId,
}: {
  service: IService;
  doctorId: number;
  centerId: number;
  visitInfo: IGetDoctorVisitInfoResponse;
}) => {
  const { appointment, callConsulation, textConsulation } = visitInfo;

  const appointmentDate = appointment.nextAppointment
    ? toJalaliDate(appointment.nextAppointment)
    : null;
  const { backgroundColor, color } = ServicesStyle[service.id as Services];

  const isAppointmentAvailable = () => {
    switch (service.id as Services) {
      case Services.Visit:
        return appointment.isAppointmentAvailable;
      case Services.Call:
        return (
          appointment.isAppointmentAvailable &&
          Boolean(callConsulation?.isAvailable)
        );
      case Services.Text:
        return (
          appointment.isAppointmentAvailable &&
          Boolean(textConsulation?.isAvailable)
        );
    }
  };

  return (
    <div
      className={cn(
        "rounded-xl text-center flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-between gap-2 py-3 px-6",
        backgroundColor
      )}
    >
      {appointmentDate ? (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <p className="text-sm text-gray-500">
              نزدیک ترین نوبت برای مراجعه جهت
            </p>
            <strong>{service.name}</strong>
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
        isAppointmentAvailable={isAppointmentAvailable()}
        doctorId={doctorId}
        centerId={centerId}
        service={service}
        date={appointment.nextAppointment}
        timeId={appointment.timeId}
        shiftId={appointment.shiftId}
        color={color}
      />
    </div>
  );
};
