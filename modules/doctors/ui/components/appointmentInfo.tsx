import { getDoctorVisitInfo } from "@/modules/dashboard/services";

import { ServiceItem } from "@/common/ui/serviceItem";

import { servicesByDefault } from "@/constants/data";

interface AppointmentInfoProps {
  doctorId: number;
  centerId?: string;
}

const VISIT_INFO_DAYS_COUNT = 30;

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

  if (!visitInfo)
    return (
      <p className="flex flex-1 justify-center items-center gap-3 border border-gray-200 rounded-sm py-10">
        اطلاعات خدمات پزشک یافت نشد
      </p>
    );

  const generateServices = () => {
    const mappedServices = new Map(
      visitInfo.services.map((s) => [s.doctorServiceType, s])
    );

    const result = servicesByDefault.map((s) => {
      const exist = mappedServices.get(s.doctorServiceType);

      if (exist)
        return {
          ...s,
          ...exist,
        };

      return s;
    });

    return result;
  };

  return (
    <div className="space-y-5">
      {generateServices().map((s, index) => (
        <ServiceItem
          key={index}
          appointment={visitInfo.appointment}
          date={visitInfo.appointment.nextAppointment}
          shiftId={visitInfo.appointment.shiftId}
          timeId={visitInfo.appointment.timeId}
          centerId={Number(centerId)}
          doctorId={doctorId}
          service={s}
        />
      ))}
    </div>
  );
};

export default AppointmentInfo;
