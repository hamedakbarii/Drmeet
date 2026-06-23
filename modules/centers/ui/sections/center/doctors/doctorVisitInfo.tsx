"use client"; // ✅ اضافه کردن use client

import { useState, useEffect } from "react";
import { getDoctorVisitInfo } from "@/modules/dashboard/services";
import { ServiceItem } from "@/common/ui/serviceItem";
import { DoctorSelection } from "./doctorSelection";
import { servicesByDefault } from "@/constants/data";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

interface DoctorVisitInfoProps {
  centerId: number;
  selectedDoctorId?: string;
  centerDoctorOptions: ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  >[];
}

const VISIT_INFO_DAYS_COUNT = 30;

export const DoctorVisitInfo = ({
  centerId,
  selectedDoctorId,
  centerDoctorOptions,
}: DoctorVisitInfoProps) => {
  const [loading, setLoading] = useState(false);
  const [visitInfo, setVisitInfo] = useState<any>(null);

  useEffect(() => {
    const fetchVisitInfo = async () => {
      if (!selectedDoctorId) {
        setVisitInfo(null);
        return;
      }

      try {
        setLoading(true);
        const data = await getDoctorVisitInfo({
          CenterId: centerId,
          DoctorId: +selectedDoctorId,
          NextDay: VISIT_INFO_DAYS_COUNT,
        });
        setVisitInfo(data);
      } catch (error) {
        console.error("Error fetching visit info:", error);
        setVisitInfo(null);
      } finally {
        setLoading(false);
      }
    };

    fetchVisitInfo();
  }, [centerId, selectedDoctorId]);

  // حالت انتخاب نشده
  if (!selectedDoctorId) {
    return (
      <p className="flex flex-1 justify-center items-center gap-3 border border-gray-200 rounded-sm py-10">
        ابتدا یک پزشک جهت مشاهده اطلاعات رزرو وقت انتخاب شود
      </p>
    );
  }

  // حالت بارگذاری
  if (loading) {
    return (
      <div className="flex flex-1 justify-center items-center gap-3 border border-gray-200 rounded-sm py-10">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
        <span>در حال بارگذاری...</span>
      </div>
    );
  }

  // حالت خطا یا نداشتن اطلاعات
  if (!visitInfo) {
    return (
      <p className="flex flex-1 justify-center items-center gap-3 border border-gray-200 rounded-sm py-10">
        اطلاعات خدمات پزشک یافت نشد
      </p>
    );
  }

  const generateServices = () => {
    const mappedServices = new Map(
      visitInfo.services.map((s: any) => [s.doctorServiceType, s]),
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
      <DoctorSelection
        centerDoctorOptions={centerDoctorOptions}
        selectedDoctorId={selectedDoctorId}
      />

      {generateServices().map((s, index) => (
        <ServiceItem
          key={index}
          appointment={visitInfo.appointment}
          date={visitInfo.appointment.nextAppointment}
          shiftId={visitInfo.appointment.shiftId}
          timeId={visitInfo.appointment.timeId}
          centerId={Number(centerId)}
          doctorId={+selectedDoctorId}
          service={s}
        />
      ))}
    </div>
  );
};