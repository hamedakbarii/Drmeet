"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { AccessControl } from "@/lib/accessControl";
import { getUserType } from "@/app/_actions/getUserType";
import { cn } from "@/lib/cn";
import { toJalaliDate } from "@/lib/toJalaliDate";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createReserveTime } from "@/modules/doctors/services";
import { requestConsultation } from "../services";

import { useConfirm } from "@/common/ui/confirmUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ReserveTime } from "@/modules/doctors/ui/components/reserveTime";

import { PayModal } from "./payModal";
import { ConsultationModal } from "./consultationModal";

import { IGetDoctorVisitInfoResponse } from "@/modules/dashboard/services/models/IGetDoctorVisitInfoResponse";
import { servicesByDefault } from "@/constants/data";
import { DoctorServiceType, User } from "@/constants/enums";
import { OnlineConsultationStatus } from "@/constants/enums/onlineConsultationStatus";

interface IServiceItemProps {
  appointment: IGetDoctorVisitInfoResponse["appointment"];
  service: IService;
  doctorId: number;
  centerId: number;
  timeId: number | null;
  shiftId: number | null;
  date: string | null;
}

type IService =
  | (typeof servicesByDefault)[number]
  | IGetDoctorVisitInfoResponse["services"][number];

const ServicesStyle = {
  [DoctorServiceType.Others]: {
    backgroundColor: "bg-gray-100",
    color: "success",
  },
  [DoctorServiceType.InPerson]: {
    backgroundColor: "bg-gray-100",
    color: "success",
  },
  [DoctorServiceType.CallConsultation]: {
    backgroundColor: "bg-rose-100",
    color: "error",
  },
  [DoctorServiceType.TextConsultation]: {
    backgroundColor: "bg-amber-100",
    color: "warning",
  },
  [DoctorServiceType.VideoConsultation]: {
    backgroundColor: "bg-pink-100",
    color: "secondary",
  },
} as const;

const callBackUrl = "/dashboard/reserved-times";

// TODO: Refactor
export const ServiceItem = ({
  service,
  appointment,
  doctorId,
  centerId,
  date,
  shiftId,
  timeId,
}: IServiceItemProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const router = useRouter();
  const confirm = useConfirm();

  const [showPayModal, setShowPayModal] = useState(false);
  const [showConsultationModal, setShowConsultationModal] = useState(false);

  const { isPending: isPendingReserveTime, onSubmit: onReserveTime } =
    useAbortableCall(
      async (values: { bankId: number }, { signal }) => {
        if (
          !service ||
          !service.id ||
          !timeId ||
          !shiftId ||
          !date ||
          !userInfo
        )
          return null;

        const res = await createReserveTime(
          {
            doctorShiftId: shiftId,
            doctorTimeId: timeId,
            patientId: userInfo.user.personalInfo.customId,
            centerId,
            doctorId,
            tariffId: service.id,
            date,
            bankId: values.bankId,
            redirectUrl: window.location.origin + callBackUrl,
          },
          {
            signal,
          }
        );
        if (!res) return null;

        return {
          response: res.data,
          payAble: service.payAble,
        };
      },
      async (result) => {
        if (!result) return;

        const { response, payAble } = result;

        if (!response) return;

        const { returnUrl } = response;

        await confirm({
          description: `برای ثبت نهائی رزرو مبلغ ${payAble.toLocaleString(
            "fa-IR"
          )} باید پرداخت شود. ادامه میدهید؟`,
          submitLabel: "بله",
          cancelLabel: "خیر",
          canRollBack: true,
        })
          .then(() => router.replace(returnUrl))
          .catch(() => router.replace(callBackUrl));

        setShowPayModal(false);
      }
    );

  const {
    isPending: isPendingRequestConsultion,
    onSubmit: onRequestConsulation,
  } = useAbortableCall(
    async (values: { description: string }, { signal }) => {
      if (!service || !service.id || !userInfo) return null;

      const res = await requestConsultation(
        {
          patientId: userInfo.user.personalInfo.customId,
          centerDoctorServicePricingId: service.id,
          consultationStatus: OnlineConsultationStatus.None,
          description: values.description,
        },
        {
          signal,
        }
      );
      if (!res) return null;

      return res.message;
    },
    async (message) => {
      if (message) toast.success(message);

      setShowConsultationModal(false);
    }
  );

  const handleReserve = async () => {
    const userType = await getUserType();
    if (!userType) return;

    const { hasAccess, message } = AccessControl([User.Patient], [userType]);

    if (!hasAccess) {
      console.error(message);
      toast.error("این عملیات فقط برای کاربر بیمار مجاز است.");
      return;
    }

    switch (service.doctorServiceType) {
      case DoctorServiceType.InPerson:
        return setShowPayModal(true);
      default:
        return setShowConsultationModal(true);
    }
  };

  const renderDescription = () => {
    const appointmentDate = appointment.nextAppointment
      ? toJalaliDate(appointment.nextAppointment)
      : null;

    if (!appointmentDate) return null;

    switch (service.doctorServiceType) {
      case DoctorServiceType.Others:
        return (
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
            {service.price && (
              <p className="text-sm text-gray-700">
                {`مبلغ خدمت: ${service.price?.toLocaleString("fa-IR")} ريال`}
              </p>
            )}
          </div>
        );
      case DoctorServiceType.InPerson:
        return (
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
            {service.price && (
              <p className="text-sm text-gray-700">
                مبلغ خدمت:
                <strong className="mx-1">
                  {`${service.price?.toLocaleString("fa-IR")} ريال`}
                </strong>
              </p>
            )}
          </div>
        );
      case DoctorServiceType.CallConsultation:
        return (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <p className="text-sm text-gray-500">
                نزدیک ترین نوبت برای مراجعه جهت
              </p>
              <strong>{service.name}</strong>
            </div>

            {service.price ? (
              <p className="text-sm text-gray-700">
                مبلغ خدمت:
                <strong className="mx-1">
                  {`${service.price?.toLocaleString("fa-IR")} ريال`}
                </strong>
              </p>
            ) : (
              <p className="text-sm text-gray-700">
                {" "}
                این خدمت برای پزشک تعریف نشده است
              </p>
            )}
          </div>
        );
      case DoctorServiceType.TextConsultation:
        return (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <p className="text-sm text-gray-500">
                نزدیک ترین نوبت برای مراجعه جهت
              </p>
              <strong>{service.name}</strong>
            </div>

            {service.price ? (
              <p className="text-sm text-gray-700">
                مبلغ خدمت:
                <strong className="mx-1">
                  {`${service.price?.toLocaleString("fa-IR")} ريال`}
                </strong>
              </p>
            ) : (
              <p className="text-sm text-gray-700">
                {" "}
                این خدمت برای پزشک تعریف نشده است
              </p>
            )}
          </div>
        );
      case DoctorServiceType.VideoConsultation:
        return (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <p className="text-sm text-gray-500">
                نزدیک ترین نوبت برای مراجعه جهت
              </p>
              <strong>{service.name}</strong>
            </div>

            {service.price ? (
              <p className="text-sm text-gray-700">
                مبلغ خدمت:
                <strong className="mx-1">
                  {`${service.price?.toLocaleString("fa-IR")} ريال`}
                </strong>
              </p>
            ) : (
              <p className="text-sm text-gray-700">
                {" "}
                این خدمت برای پزشک تعریف نشده است
              </p>
            )}
          </div>
        );
    }
  };

  const styles = ServicesStyle[service.doctorServiceType];
  if (!styles) return null;

  const { backgroundColor, color } = styles;

  const loading = isPendingReserveTime || isPendingRequestConsultion;

  const isAvailabe = useMemo(() => {
    switch (service.doctorServiceType) {
      case DoctorServiceType.Others:
        return appointment.isAppointmentAvailable && Boolean(service.id);
      case DoctorServiceType.InPerson:
        return appointment.isAppointmentAvailable && Boolean(service.id);
      case DoctorServiceType.CallConsultation:
        return appointment.isAppointmentAvailable && Boolean(service.id);
      case DoctorServiceType.TextConsultation:
        return appointment.isAppointmentAvailable && Boolean(service.id);
      default:
        return false;
    }
  }, [service, appointment]);

  return (
    <div
      className={cn(
        "rounded-xl text-center flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-between gap-2 py-3 px-6",
        backgroundColor
      )}
    >
      {isAvailabe ? (
        renderDescription()
      ) : (
        <p className="text-sm text-gray-700">
          اطلاعاتی جهت دریافت خدمت
          <strong className="font-semibold inline-block mx-1">{`« ${service.name} »`}</strong>
          یافت نشد
        </p>
      )}
      <ReserveTime
        disabled={!isAvailabe || loading}
        doctorId={doctorId}
        color={color}
        onReserveTime={handleReserve}
        otherAppointment={
          (!userInfo || userInfo.userRoles.includes(User.Patient)) &&
          service.doctorServiceType === DoctorServiceType.InPerson
        }
        reserveAppoitmentLabel={
          service.doctorServiceType !== DoctorServiceType.InPerson
            ? "درخواست"
            : "دریافت نوبت"
        }
      />
      {showPayModal && (
        <PayModal
          disabled={loading}
          onSubmit={onReserveTime}
          onClose={() => setShowPayModal(false)}
        />
      )}
      {showConsultationModal && (
        <ConsultationModal
          disabled={loading}
          serviceName={service.name}
          onSubmit={onRequestConsulation}
          onClose={() => setShowPayModal(false)}
        />
      )}
    </div>
  );
};
