"use client";

import Image from "next/image";
import { Divider } from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import { z } from "zod";
import { useFormContext } from "react-hook-form";
import qs from "query-string";

import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";

import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import { ICONS } from "@/constants/icons";
import { ReceiveTurnSchema } from "@/constants/schemas";
import { ReceiveTurnStage } from "@/constants/enums/receiveTurnSteps";

interface CenterStageProps {
  doctor: IGetDoctorByIdResponse;
}

export const CenterStage = ({ doctor }: CenterStageProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const { setValue, watch } =
    useFormContext<Pick<z.infer<typeof ReceiveTurnSchema>, "centerId">>();

  const centerId = watch("centerId") as string;
  const handleClick = (centerId: string) => {
    setValue("centerId", centerId);
  };

  const handleNext = () => {
    const url = qs.stringifyUrl({
      url: pathname,
      query: {
        stage: ReceiveTurnStage.DateTime_Stage,
      },
    });

    router.push(url);
  };

  const isDisabled = !centerId;

  return (
    <div className="relative h-full pt-10 flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-0 justify-center lg:justify-evenly">
      {/* Doctor Info Section */}
      <div className="flex items-start gap-2">
        <div className="relative size-24 rounded-full overflow-hidden">
          <Image
            src={
              doctor.picture
                ? "data:image/png;base64," + doctor.picture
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
            color="primary"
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
            doctor.centers.map((c, index) => (
              <button
                key={c.centerId}
                type="button"
                className={cn(
                  "w-full p-2 rounded-sm cursor-pointer bg-gray-100 border border-gray-200 hover:bg-primary/20 transition-colors duration-300",
                  centerId === c.centerId &&
                    "bg-primary hover:bg-primary text-gray-50"
                )}
                onClick={() => handleClick(c.centerId)}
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
