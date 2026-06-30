"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Divider } from "@mui/material";
import { useRouter } from "next/navigation";
import { useFormContext } from "react-hook-form";

import { getDoctorVisitInfo } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { cn } from "@/lib/cn";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";

import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import { ICONS } from "@/constants/icons";
import { IGetDoctorVisitInfoResponse } from "@/modules/dashboard/services/models/IGetDoctorVisitInfoResponse";
import { FromType, initTariff } from ".";
import { DoctorServiceType } from "@/constants/enums";

interface CenterStageProps {
  doctor: IGetDoctorByIdResponse;
  onNext: () => void;
  onCenterChange: (centerId: number) => void;
  isModal?: boolean;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

interface IService {
  id: number;
  name: string;
  doctorServiceType: DoctorServiceType;
  price: number;
  payAble: number;
}

export const CenterStage = ({
  doctor,
  onNext,
  onCenterChange,
  isModal,
}: CenterStageProps & { isModal?: boolean }) => {
  const router = useRouter();
  const { setValue, watch } = useFormContext<FromType>();
  const revalidateCenterSetttings = useAppLocalStorageStore(
    (s) => s.revalidateCenterSettings,
  );

  const [services, setServices] = useState<IService[] | null>(null);
  const centerId = watch("centerId");
  const tariff = watch("tariff");

  const handleClickCenter = async (id: number) => {
    if (id === centerId) {
      onCenterChange(0);
      return setValue("centerId", 0);
    }

    await revalidateCenterSetttings(id);
    onCenterChange(id);
    return setValue("centerId", id);
  };

  const handleClickService = (s: IService) => {
    if (s.id === tariff?.id) return setValue("tariff", initTariff);

    return setValue("tariff", s);
  };

  const handleNext = () => {
    onNext();
  };

  const { onSubmit: loadDoctorServices } =
    useAbortableCall<IGetDoctorVisitInfoResponse | null>(
      async ({ signal }) => {
        if (!centerId) {
          setServices(null);
          setValue("tariff", initTariff);

          return null;
        }

        const data = await getDoctorVisitInfo(
          {
            CenterId: +centerId,
            DoctorId: doctor.id,
          },
          { signal },
        );
        return data;
      },
      (data) => {
        if (!data) return;

        const { services } = data;
        const nomalizedServices = services.filter(
          (s) => s.id && s.doctorServiceType && s.payAble && s.price,
        ) as IService[];
        setServices(nomalizedServices);
      },
    );

  useEffect(() => {
    loadDoctorServices();
  }, [centerId]);

  const isDisabled = !centerId || tariff.id === 0;

  useEffect(() => {
    if (doctor.centers.length > 0 && centerId === 0) {
      const firstCenterId = doctor.centers[0].id;
      handleClickCenter(firstCenterId);
    }
  }, [doctor.centers]);

  useEffect(() => {
    if (services && services.length > 0 && tariff.id === 0) {
      setValue("tariff", services[0]);
    }
  }, [services]);

  return (
    <div
      className={`relative w-full flex justify-around items-center  ${isModal ? "!h-[600px]" : "h-[715px]"}`}
    >
      {/* Doctor Info Section */}
      <div className="flex items-start gap-2">
        <div className="relative size-24 rounded-full overflow-hidden">
          <Image
            src={
              doctor.picture
                ? BASE_URL + doctor.picture
                : "/images/noProfile.png"
            }
            fill
            alt={doctor.fullName}
            className="object-center"
            unoptimized
          />
        </div>

        <div className="space-y-4 text-center">
          <div className="!space-y-1">
            <h3 className="text-xl font-semibold">{doctor.fullName}</h3>
            {doctor.expertiseName && (
              <small className="text-sm text-gray-400 block">
                {doctor.expertiseName}
              </small>
            )}
          </div>
          <ButtonUI
            onClick={() => router.back()}
            color="error"
            endIcon={<ICONS.Undo className="size-5" />}
            className="!text-center !text-sm !py-1.5 !px-4"
          >
            بازگشت
          </ButtonUI>
        </div>
      </div>

      {/* select Doctor Center */}
      <div className="w-full max-w-lg space-y-5">
        <Divider className="text-gray-600">
          <p>مراکز پزشک</p>
        </Divider>

        <div className="space-y-2 min-h-44 max-h-56 overflow-y-auto p-2">
          {doctor.centers.length > 0 ? (
            doctor.centers.map((c) => (
              <button
                key={c.id}
                type="button"
                className={cn(
                  "w-full p-2 rounded-sm cursor-pointer bg-gray-100 border border-gray-200 hover:bg-primary/20 transition-colors duration-300",
                  centerId === c.id &&
                    "bg-primary hover:bg-primary text-gray-50",
                )}
                onClick={() => handleClickCenter(c.id)}
              >
                {c.name}
              </button>
            ))
          ) : (
            <p className="w-full text-center p-2 text-gray-600">
              پزشک مرکزی ندارد
            </p>
          )}
        </div>

        <Divider className="text-gray-600">
          <p>خدمت</p>
        </Divider>

        <div className="space-y-2 h-48 overflow-y-auto p-2">
          {services ? (
            services.length > 0 ? (
              services.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={cn(
                    "w-full p-2 rounded-sm cursor-pointer bg-gray-100 border border-gray-200 hover:bg-primary/20 transition-colors duration-300",
                    tariff?.id === s.id &&
                      "bg-primary hover:bg-primary text-gray-50",
                  )}
                  onClick={() => handleClickService(s)}
                >
                  {`${s.name} (مبلغ: ${(s.price || 0).toLocaleString(
                    "fa-IR",
                  )} ريال )`}
                </button>
              ))
            ) : (
              <p className="w-full text-center p-2 text-gray-600">
                پزشک خدمتی ندارد
              </p>
            )
          ) : (
            <p className="w-full text-center p-2 text-gray-600">
              ابتدا مرکز را انتخاب کنید
            </p>
          )}
        </div>
      </div>

      <ButtonUI
        disabled={isDisabled}
        className="!py-1 !w-28 !absolute !bottom-0 !left-1/2 -translate-x-1/2 !bg-primary"
        color="primary"
        onClick={handleNext}
      >
        بعدی
      </ButtonUI>
    </div>
  );
};
