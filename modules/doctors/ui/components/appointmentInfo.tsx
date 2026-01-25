import { toJalaliDate } from "@/lib/toJalaliDate";
import { cn } from "@/lib/cn";

import { getDoctorVisitInfo } from "@/modules/dashboard/services";

import { ReserveTime } from "./reserveTime";

import { IGetDoctorVisitInfoResponse } from "@/modules/dashboard/services/models/IGetDoctorVisitInfoResponse";

interface AppointmentInfoProps {
  doctorId: number;
  centerId?: string;
}

const VISIT_INFO_DAYS_COUNT = 30;
type IService = IGetDoctorVisitInfoResponse["services"][number];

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

const AppointmentInfo = async ({
  doctorId,
  centerId,
}: AppointmentInfoProps) => {
  if (!centerId)
    return (
      <p className="flex flex-1 justify-center items-center gap-3 border border-gray-200 rounded-sm py-10">
        ابتدا یک مرکز جهت مشاهده اطلاعات رزرو پزشک انتخاب شود
      </p>
    );

  const visitInfo = await getDoctorVisitInfo({
    CenterId: +centerId,
    DoctorId: doctorId,
    NextDay: VISIT_INFO_DAYS_COUNT,
  });

  if (!visitInfo) return null;

  const { services } = visitInfo;

  return (
    <div className="space-y-5">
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

export default AppointmentInfo;
