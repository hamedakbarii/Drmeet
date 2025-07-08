import Image from "next/image";
import Link from "next/link";

import { ButtonUI } from "@/components/ui/buttonUI";

import { Stars } from "../../../../../components/ui/stars";

import { ICONS } from "@/constants/icons";
import { contactType, doctors } from "@/constants/fakeData";
import { Divider } from "@mui/material";

interface DoctorsProps {
  sortBy?: string;
}

export const Doctors = ({ sortBy }: DoctorsProps) => {
  const isToday = (freeDate: Date) => {
    const today = new Date();

    const isToday =
      freeDate.getDate() == today.getDate() &&
      freeDate.getMonth() == today.getMonth() &&
      freeDate.getFullYear() == today.getFullYear();
    return isToday;
  };

  const filterDoctors = () => {
    let filteredData = doctors;

    switch (sortBy) {
      case "mostRate": {
        const sortedDoctors = doctors.toSorted((a, b) => b.rate - a.rate);
        filteredData = sortedDoctors;
        break;
      }
      case "closestAppointment": {
        const sortedDoctors = doctors.toSorted((a, b) =>
          a.freeDate > b.freeDate ? -1 : 1
        );
        filteredData = sortedDoctors;
        break;
      }
      case "leastTariff": {
        const sortedDoctors = doctors.toSorted(
          (a, b) => a.visitTariff - b.visitTariff
        );
        filteredData = sortedDoctors;
        break;
      }
    }
    return filteredData;
  };

  return (
    <div className="space-y-4">
      {/* Doctor Card */}
      {filterDoctors().map((d) => (
        <div key={d.id} className="border border-gray-200 rounded-xl py-3">
          {/* DoctorInfo */}
          <div className="flex flex-col md:flex-row items-start justify-between px-4.5">
            {/* DoctorImage and Infos */}
            <div className="w-full md:w-fit flex flex-col md:flex-row items-center md:items-start justify-start gap-3">
              <div className="!space-y-1">
                <div className="relative">
                  <Image
                    src={d.picture ?? "/images/doctorAvatar/men.png"}
                    alt="doctor-img"
                    width={100}
                    height={100}
                  />
                  {/* Render the Online indicator dynamically */}
                  <span className="absolute bottom-0 right-1/5 translate-x-1/5 inline-block size-5 rounded-full bg-green-400" />
                </div>
                <div className="flex items-center justify-center">
                  <Stars doctorId={d.id.toString()} defaultRate={d.rate} />
                </div>
              </div>

              <div className="flex flex-col items-center md:items-start justify-center gap-1">
                <Link
                  href={`/doctors/${d.id}`}
                  className="font-semibold text-slate-500 hover:text-slate-700 transition-colors text-xl"
                >
                  {d.firstName} {d.lastName}
                </Link>
                <h2 className="text-gray-400">
                  {d.expertise} ({d.workExperience.toLocaleString("fa")} سال
                  تجربه)
                </h2>
                <h4 className="text-sm text-gray-400 !space-x-1">
                  <ICONS.ThumbsUp className="size-4 inline" />
                  <p className="inline">
                    پیشنهاد {d.popularityRatePercent.toLocaleString("fa")} درصد
                    کاربران
                  </p>
                </h4>
                <p className="text-gray-500 text-center">
                  نزدیکترین نوبت حضوری:
                  <span> {d.freeDate.toLocaleDateString("fa")}</span>
                  {isToday(d.freeDate) ? (
                    <span className="inline-block text-green-500 mr-1">
                      ( نوبت امروز )
                    </span>
                  ) : null}
                </p>
              </div>
            </div>

            <div className="w-full md:w-fit flex flex-col md:justify-between items-center md:items-end min-h-28 gap-5 md:gap-0 pt-5 md:pt-0">
              <div className="flex items-center justify-center gap-2">
                <ButtonUI className="!bg-gray-100 !text-gray-400 hover:!bg-gray-100 hover:!text-gray-700 !transition-colors !ease-in-out duration-300 !min-w-fit !p-1 !shadow-none !rounded-lg">
                  <ICONS.Location className="size-5" />
                </ButtonUI>
                <p className="bg-gray-100 text-gray-500 p-0.5 px-3 shadow-none rounded-lg">
                  نزدیک ترین مرکز به شما
                </p>
              </div>

              {/* ContactType */}
              <div className="flex items-center justify-center flex-wrap gap-5">
                {contactType.map((c) => (
                  <div
                    key={c.value}
                    className="inline-flex items-start gap-2 text-gray-500"
                  >
                    <c.icons className="size-5" />
                    {c.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Divider className="!w-full !my-2.5" />

          <div className="flex flex-col md:flex-row items-center justify-between pl-2 pr-5 gap-2 md:gap-0">
            <span className="space-x-2">
              <span className="p-1 bg-gray-100 text-gray-400 rounded-md">
                <ICONS.Location className="size-5 inline" />
              </span>
              <p className="inline text-gray-500">
                آدرس:
                <span className="text-gray-700"> {d.address}</span>
              </p>
            </span>
            <div className="w-full max-w-full md:max-w-[260px] flex flex-col md:flex-row items-center justify-center gap-2">
              <Link
                href={`/reserveTime/${d.id}`}
                className="block w-full md:inline"
              >
                <ButtonUI className="w-full md:w-auto !bg-green-700 hover:!bg-green-600 !text-base !px-5 !py-2">
                  نوبت حضوری
                </ButtonUI>
              </Link>
              <Link
                href={`/onlineConsultation/${d.id}`}
                className="block w-full lg:inline"
              >
                <ButtonUI className="w-full md:w-auto !bg-primary-dark hover:!bg-primary !text-base !px-5 !py-2">
                  مشاوره آنلاین
                </ButtonUI>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
