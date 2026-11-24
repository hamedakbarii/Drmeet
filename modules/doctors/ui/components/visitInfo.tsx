import Link from "next/link";

import { AuthCheck } from "@/common/ui/authCheck";
import { ButtonUI } from "@/common/ui/buttonUI";
import { MapUI } from "@/common/ui/map";

import { SuggestDoctor } from "./suggestDoctor";
import { DoctorResumeSection } from "../sections/doctorSections/doctorResumeSection";
import CentersButton from "./centersButton";
import AppointmentInfo from "./appointmentInfo";

import { ICONS } from "@/constants/icons";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import { CenterOwnershipTypes } from "@/constants/enums";

interface VisitInfoProps {
  doctor: IGetDoctorByIdResponse;
  centerId?: string;
}

export const VisitInfo = async ({ doctor, centerId }: VisitInfoProps) => {
  return (
    <section className="col-span-1 h-full max-h-fit space-y-5 lg:space-y-10">
      <div className="space-y-5">
        <h3 className="text-lg lg:text-base text-slate-700 font-semibold text-center">
          مراکز
        </h3>
        <CentersButton
          activeCenter={centerId}
          centers={doctor.centers.map((c) => ({
            id: c.id,
            name: c.name,
            centerType: CenterOwnershipTypes.PrivateOffice,
          }))}
        />
      </div>

      <AppointmentInfo doctorId={doctor.id} centerId={centerId} />

      <Link href={`/help`} className="inline-block w-full">
        <ButtonUI
          fullWidth
          className="!bg-sky-600 hover:!bg-sky-500 !text-lg !p-3 !rounded-xl"
        >
          فایل آموزش نحوه دریافت نوبت
        </ButtonUI>
      </Link>

      {(doctor.address &&
        doctor.address.province &&
        doctor.address.city &&
        doctor.address.addressLine && (
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-0 rounded-xl p-3 bg-[#ffa8a8] space-x-2">
            <span className="inline-block w-fit rounded-full bg-gray-100/80 p-2">
              <ICONS.Location className="size-7" />
            </span>
            <h4 className="text-slate-700 text-ellipsis">
              {`${doctor.address.province}، ${doctor.address.city}، ${doctor.address.addressLine}`}
            </h4>
          </div>
        )) ||
        null}

      {(doctor.address &&
        doctor.address.longitude &&
        doctor.address.latitude && (
          <div className="flex items-center justify-center h-[300px] z-0 border border-gray-300 rounded-sm">
            <MapUI
              coordination={{
                lat: doctor.address.latitude || 1,
                lng: doctor.address.longitude || 2,
              }}
            />
          </div>
        )) ||
        null}

      {/* <AuthCheck>
        <SuggestDoctor />
      </AuthCheck> */}

      {/* <DoctorResumeSection doctor={doctor} /> */}
    </section>
  );
};
