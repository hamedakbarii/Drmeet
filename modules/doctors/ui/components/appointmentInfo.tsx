import { toJalaliDate } from "@/lib/toJalaliDate";

import { getDoctorVisitInfo } from "@/modules/dashboard/services";

import { ReserveTime } from "./reserveTime";
import ServicesButton from "./serviceButton";
import { IGetDoctorByIdResponse } from "../../services/models/IGetDoctorByIdResponse";

interface AppointmentInfoProps {
  doctorId: number;
  centerId: string;
  serviceId?: string;
  // departmentId: string;
  reservedTimes: IGetDoctorByIdResponse["doctorReservedTimes"];
}

const VISIT_INFO_DAYS_COUNT = 30;

// TODO: Remove the departmentId
const AppointmentInfo = async ({
  doctorId,
  centerId,
  // departmentId,
  serviceId,
  reservedTimes,
}: AppointmentInfoProps) => {
  const visitInfo = await getDoctorVisitInfo({
    CenterId: +centerId,
    DoctorId: doctorId,
    // DepartmentId: +departmentId,
    NextDay: VISIT_INFO_DAYS_COUNT,
  });

  if (!visitInfo) return null;

  const appointmentDate = toJalaliDate(visitInfo.appointment.nextAppointment);

  const isReserved =
    reservedTimes?.includes(visitInfo.appointment.timeId) || false;

  return (
    <div className="space-y-2">
      {visitInfo.services.length > 0 && (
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
      {serviceId && (
        <div className="rounded-xl bg-gray-100 text-center flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-between gap-2 py-3 px-6">
          <div className="space-y-2">
            <p className="text-sm text-gray-500">نزدیک ترین نوبت برای مراجعه</p>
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
          <ReserveTime
            isAppointmentAvailable={
              visitInfo.appointment.isAppointmentAvailable || isReserved
            }
            doctorId={+doctorId}
            centerId={+centerId}
            serviceId={+serviceId}
            date={visitInfo.appointment.nextAppointment}
            timeId={visitInfo.appointment.timeId}
            shiftId={visitInfo.appointment.shiftId}
          />
        </div>
      )}
    </div>
  );
};
export default AppointmentInfo;
