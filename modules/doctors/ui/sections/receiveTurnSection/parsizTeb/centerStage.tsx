"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Divider } from "@mui/material";
import { useRouter } from "next/navigation";
import { useFormContext } from "react-hook-form";

import { getDoctorVisitInfo } from "@/modules/dashboard/services";
import { cn } from "@/lib/cn";
import { getParsizTebCenterDepartments } from "@/modules/doctors/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";

import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import { ICONS } from "@/constants/icons";
import { IGetDoctorVisitInfoResponse } from "@/modules/dashboard/services/models/IGetDoctorVisitInfoResponse";
import { FromType, initService } from ".";
import { IGetParsizTebCenterDepartmentsResponse } from "@/modules/doctors/services/models/IGetParsizTebCenterDepartmentsResponse";
import { DoctorServiceType } from "@/constants/enums";

interface CenterStageProps {
  doctor: IGetDoctorByIdResponse;
  onNext: () => void;
  onCenterChange: (centerId: number) => void;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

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
}: CenterStageProps) => {
  const router = useRouter();
  const { setValue, watch } = useFormContext<FromType>();
  const revalidateCenterSetttings = useAppLocalStorageStore(
    (s) => s.revalidateCenterSettings
  );

  const [departments, setDepartments] = useState<
    IGetDoctorByIdResponse["centers"][number]["departments"]
  >([]);
  const [services, setServices] = useState<IService[] | null>(null);
  const centerId = watch("centerId");
  const departmentId = watch("departmentId");
  const service = watch("service");

  const handleClickCenter = async (id: number) => {
    setValue("departmentId", 0);
    setDepartments([]);
    if (id === centerId) {
      onCenterChange(0);
      return setValue("centerId", 0);
    }

    await revalidateCenterSetttings(id);
    onCenterChange(id);
    return setValue("centerId", id);
  };

  const handleClickDepartment = (id: number) => {
    if (id === departmentId) return setValue("departmentId", 0);

    return setValue("departmentId", id);
  };

  const handleClickService = (s: IService) => {
    if (s.id === service?.id) return setValue("service", initService);

    return setValue("service", s);
  };

  const handleNext = () => {
    onNext();
  };

  const { onSubmit: loadDepartments } = useAbortableCall<
    IGetParsizTebCenterDepartmentsResponse[] | null
  >(
    async ({ signal }) => {
      if (!centerId) return [];

      const selectedCenter = doctor.centers.find((c) => c.id === centerId);
      if (!selectedCenter) return [];

      const data = await getParsizTebCenterDepartments(
        {
          CenterId: centerId,
        },
        {
          signal,
        }
      );
      return data;
    },
    (data) => {
      if (!data) return;

      const departments = data.map((d) => ({
        id: d.id,
        name: d.title,
      }));

      setDepartments(departments);
    }
  );

  const { onSubmit: loadDoctorServices } =
    useAbortableCall<IGetDoctorVisitInfoResponse | null>(
      async ({ signal }) => {
        if (!centerId || !departmentId) {
          setServices(null);
          setValue("service", initService);

          return null;
        }

        const data = await getDoctorVisitInfo(
          {
            CenterId: +centerId,
            DepartmentId: +departmentId,
            DoctorId: doctor.id,
          },
          {
            signal,
          }
        );
        return data;
      },
      (data) => {
        if (!data) return;

        const { services } = data;
        const nomalizedServices = services.filter(
          (s) => s.id && s.doctorServiceType && s.payAble && s.price
        ) as IService[];
        setServices(nomalizedServices);
      }
    );

  useEffect(() => {
    loadDepartments();
  }, [centerId]);

  useEffect(() => {
    loadDoctorServices();
  }, [departmentId]);

  const isDisabled = !centerId || !departmentId || service.id === 0;

  return (
    <div className="relative h-full min-h-[715px] pt-10 flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-0 justify-center lg:justify-evenly">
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
      <div className="w-full max-w-lg">
        <Divider className="text-gray-600">
          <p>مراکز پزشک</p>
        </Divider>

        <div className="space-y-2 h-44 overflow-y-auto p-2">
          {doctor.centers.length > 0 ? (
            doctor.centers.map((c) => (
              <button
                key={c.id}
                type="button"
                className={cn(
                  "w-full p-2 rounded-sm cursor-pointer bg-gray-100 border border-gray-200 hover:bg-primary/20 transition-colors duration-300",
                  centerId === c.id &&
                    "bg-primary hover:bg-primary text-gray-50"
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
          <p>بخش</p>
        </Divider>

        <div className="space-y-2 h-36 overflow-y-auto p-2">
          {departments.length > 0 ? (
            departments.map((d) => (
              <button
                key={d.id}
                type="button"
                className={cn(
                  "w-full p-2 rounded-sm cursor-pointer bg-gray-100 border border-gray-200 hover:bg-primary/20 transition-colors duration-300",
                  departmentId === d.id &&
                    "bg-primary hover:bg-primary text-gray-50"
                )}
                onClick={() => handleClickDepartment(d.id)}
              >
                {d.name}
              </button>
            ))
          ) : (
            <p className="w-full text-center p-2 text-gray-600">
              {centerId ? "مرکز بخش ندارد" : "ابتدا مرکز را انتخاب کنید"}
            </p>
          )}
        </div>
        <Divider className="text-gray-600">
          <p>خدمت</p>
        </Divider>

        <div className="space-y-2 h-28 overflow-y-auto p-2">
          {services ? (
            services.length > 0 ? (
              services.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={cn(
                    "w-full p-2 rounded-sm cursor-pointer bg-gray-100 border border-gray-200 hover:bg-primary/20 transition-colors duration-300",
                    service?.id === s.id &&
                      "bg-primary hover:bg-primary text-gray-50"
                  )}
                  onClick={() => handleClickService(s)}
                >
                  {`${s.name} (مبلغ: ${(s.price || 0).toLocaleString(
                    "fa-IR"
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
        className="!py-1 !absolute !bottom-0 !left-2"
        color="primary"
        onClick={handleNext}
      >
        بعدی
      </ButtonUI>
    </div>
  );
};
