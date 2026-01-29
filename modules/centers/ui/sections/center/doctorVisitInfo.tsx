import Image from "next/image";
import Link from "next/link";

import { getDoctorVisitInfo } from "@/modules/dashboard/services";

import { ServiceItem } from "@/common/ui/serviceItem";

import { servicesByDefault } from "@/constants/data";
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
