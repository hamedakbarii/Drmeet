import { toJalaliDate } from "@/lib/toJalaliDate";

import { getDoctorVisitInfo } from "@/modules/dashboard/services";

import { ReserveTime } from "./reserveTime";

interface AppointmentInfoProps {
  doctorId: number;
  centerId: string;
}

const VISIT_INFO_DAYS_COUNT = 30;

const AppointmentInfo = async ({
  doctorId,
  centerId,
}: AppointmentInfoProps) => {
  const visitInfo = await getDoctorVisitInfo({
    CenterId: +centerId,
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
export default AppointmentInfo;
