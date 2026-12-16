import Image from "next/image";
import Link from "next/link";

import { ButtonUI } from "@/common/ui/buttonUI";
import { Stars } from "@/common/ui/stars";
import { PopoverCol } from "@/common/ui/popoverCol";

import { ICONS } from "@/constants/icons";
import { IGetDoctorsResponse } from "@/modules/doctors/services/models/IGetDoctorsResponse";

interface DoctorItemProps {
  doctor: IGetDoctorsResponse["list"][number];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const DoctorItem = ({ doctor }: DoctorItemProps) => {
  return (
    <div className="mx-auto lg:mx-0 space-y-1 border border-gray-200 rounded-sm shadow-sm min-h-[200px] w-full min-w-0">
      <div className="p-4 py-2 flex items-center justify-center gap-3 sm:justify-evenly">
        <div className="space-y-2 shrink-0">
          <div className="overflow-hidden rounded-full size-14 sm:size-16 relative mx-auto">
            <Image
              priority
              src={
                doctor.picture
                  ? BASE_URL + doctor.picture
                  : "/images/noProfile.png"
              }
              alt="logo"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
              unoptimized
            />
          </div>
          <Stars readOnly value={doctor.score.count} />
        </div>

        <div className="!space-y-1 min-w-0 flex-1">
          <PopoverCol
            title={doctor.fullName}
            className="font-semibold block text-base"
            maxLengthValue={25}
          />
          <PopoverCol
            title={doctor.expertiseName || "ثبت نشده"}
            className="text-sm text-gray-400"
            maxLengthValue={20}
          />
          <div className="flex items-center gap-0.5">
            <ICONS.Location className="size-4" />
            <PopoverCol
              title={doctor.address.province || "ثبت نشده"}
              className="text-xs text-gray-500"
              maxLengthValue={20}
            />
          </div>
        </div>
      </div>
      <hr className="text-gray-300" />

      <div className="py-2 px-2 flex items-stretch justify-center gap-2">
        {doctor.appointment ? (
          <Link
            href={`/receive-turn/${doctor.id}`}
            className="flex-1 min-w-0 sm:flex-none"
          >
            <ButtonUI className="w-full whitespace-nowrap !bg-green-700 hover:!bg-green-600 !text-sm !px-2 sm:!px-5 !py-1.5">
              نوبت حضوری
            </ButtonUI>
          </Link>
        ) : (
          <div className="flex-1 min-w-0 sm:flex-none">
            <ButtonUI
              className="w-full whitespace-nowrap !bg-green-700 hover:!bg-green-600 !text-sm !px-2 sm:!px-5 !py-1.5"
              disabled
            >
              نوبت حضوری
            </ButtonUI>
          </div>
        )}
        <Link
          href={`/consultation/${doctor.id}`}
          className="flex-1 min-w-0 sm:flex-none"
        >
          <ButtonUI
            className="w-full whitespace-nowrap !bg-primary hover:!bg-primary/80 !text-sm !px-2 sm:!px-5 !py-1.5"
            // disabled={!doctor.onlineVisit}
          >
            مشاوره آنلاین
          </ButtonUI>
        </Link>
      </div>
    </div>
  );
};
