"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Divider } from "@mui/material";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useFormContext } from "react-hook-form";

import { cn } from "@/lib/cn";
import { getParsizTebCenterDepartments } from "@/modules/doctors/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";

import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import { ICONS } from "@/constants/icons";
import { ReceiveTurnSchema } from "@/constants/schemas";
import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";

interface CenterStageProps {
  doctor: IGetDoctorByIdResponse;
  useParsizTebShifts: boolean;
  onNext: () => void;
}

type FromType = z.infer<typeof ReceiveTurnSchema>;

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const CenterStage = ({
  doctor,
  useParsizTebShifts,
  onNext,
}: CenterStageProps) => {
  const router = useRouter();
  const { setValue, watch } = useFormContext<FromType>();
  const revalidateCenterSetttings = useAppLocalStorageStore(
    (s) => s.revalidateCenterSettings
  );

  const [isPrivateClinic, setIsPrivateClinic] = useState(false);
  const [departments, setDepartments] = useState<
    IGetDoctorByIdResponse["centers"][number]["departments"]
  >([]);
  const centerId = watch("centerId");
  const departmentId = watch("departmentId");
  const serviceId = watch("serviceId");

  const handleClickCenter = async (id: number) => {
    setValue("departmentId", 0);
    setDepartments([]);
    if (id === centerId) return setValue("centerId", 0);

    await revalidateCenterSetttings(id);
    return setValue("centerId", id);
  };

  const handleClickDepartment = (id: number) => {
    if (id === departmentId) return setValue("departmentId", 0);

    return setValue("departmentId", id);
  };

  const handleClickService = (id: number) => {
    if (id === serviceId) return setValue("serviceId", 0);

    return setValue("serviceId", id);
  };

  const handleNext = () => {
    onNext();
  };

  const loadDepartments = async () => {
    if (!centerId) return [];

    const selectedCenter = doctor.centers.find((c) => c.id === centerId);
    if (!selectedCenter) return [];

    setIsPrivateClinic(
      selectedCenter.centerType === CenterOwnershipTypes.PrivateOffice
    );

    if (!useParsizTebShifts)
      return setDepartments(selectedCenter.departments || []);

    const data = await getParsizTebCenterDepartments({
      CenterId: centerId,
    });
    if (!data) return;

    const departments = data.map((d) => ({
      id: d.id,
      name: d.title,
    }));

    setDepartments(departments);
  };

  useEffect(() => {
    loadDepartments();
  }, [centerId]);

  const isDisabled =
    !centerId ||
    (useParsizTebShifts && !departmentId) ||
    (!isPrivateClinic && !departmentId) ||
    (!useParsizTebShifts && !serviceId);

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
          />
        </div>

        <div className="space-y-4 text-center">
          <div className="space-y-1">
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
                  "w-full p-2 rounded-sm cursor-pointer bg-gray-100 border border-gray-200 hover:bg-secondary/20 transition-colors duration-300",
                  centerId === c.id &&
                    "bg-secondary hover:bg-secondary text-gray-50"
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
                  "w-full p-2 rounded-sm cursor-pointer bg-gray-100 border border-gray-200 hover:bg-secondary/20 transition-colors duration-300",
                  departmentId === d.id &&
                    "bg-secondary hover:bg-secondary text-gray-50"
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
        {!useParsizTebShifts && (
          <>
            <Divider className="text-gray-600">
              <p>خدمت</p>
            </Divider>

            <div className="space-y-2 h-28 overflow-y-auto p-2">
              {doctor.availableServices &&
              doctor.availableServices?.length > 0 ? (
                doctor.availableServices.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={cn(
                      "w-full p-2 rounded-sm cursor-pointer bg-gray-100 border border-gray-200 hover:bg-secondary/20 transition-colors duration-300",
                      serviceId === s.id &&
                        "bg-secondary hover:bg-secondary text-gray-50"
                    )}
                    onClick={() => handleClickService(s.id)}
                  >
                    {s.name}
                  </button>
                ))
              ) : (
                <p className="w-full text-center p-2 text-gray-600">
                  پزشک خدمتی ندارد
                </p>
              )}
            </div>
          </>
        )}
      </div>

      <ButtonUI
        disabled={isDisabled}
        className="!py-1 !absolute !bottom-0 !left-2"
        color="secondary"
        onClick={handleNext}
      >
        بعدی
      </ButtonUI>
    </div>
  );
};
