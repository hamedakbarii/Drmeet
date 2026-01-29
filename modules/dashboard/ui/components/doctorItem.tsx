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
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const DoctorItem = ({ doctor }: DoctorItemProps) => {
  return (
    <div className="mx-auto lg:mx-0 space-y-1 border border-gray-200 rounded-sm shadow-sm max-h-fit max-w-xs">
      <div className="p-4 py-2 flex items-center justify-evenly">
        <div className="space-y-2">
          <div className="overflow-hidden rounded-full size-16 relative mx-auto">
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

        <div className="!space-y-1">
          <PopoverCol
            title={doctor.fullName}
            className="font-semibold block text-base"
            maxLengthValue={25}
          />
          <PopoverCol
            title={doctor.expertise || "ثبت نشده"}
            className="text-sm text-gray-400"
            maxLengthValue={20}
          />
          <div className="flex items-center gap-0.5">
            <ICONS.Location className="size-4" />
            <PopoverCol
              title={doctor.address.addressLine || "ثبت نشده"}
              className="text-xs text-gray-500"
              maxLengthValue={20}
            />
            {/* <span className="text-xs text-gray-500">
              {doctor.address.addressLine}
            </span> */}
          </div>
        </div>
      </div>
      <hr className="text-gray-300" />

      <div className="py-2 flex justify-center gap-2">
        <Link href={`/receive-turn/${doctor.id}`}>
          <ButtonUI className="w-full md:w-auto !bg-green-700 hover:!bg-green-600 !text-sm !px-5 !py-1.5">
            نوبت حضوری
          </ButtonUI>
        </Link>
        <Link href={`/consultation/${doctor.id}`}>
          <ButtonUI className="w-full md:w-auto !bg-primary hover:!bg-primary/80 !text-sm !px-5 !py-1.5">
            مشاوره آنلاین
          </ButtonUI>
        </Link>
      </div>
    </div>
  );
};
