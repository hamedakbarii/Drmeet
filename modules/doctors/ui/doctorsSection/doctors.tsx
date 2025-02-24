import Image from "next/image";
import Link from "next/link";

import { ButtonUI } from "@/components/ui/buttonUI";
import { Seperator } from "@/components/ui/seperator";

import { Stars } from "./stars";

import { ICONS } from "@/constants/icons";
import { contactType, doctors } from "@/constants/fakeData";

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
        <div key={d.id} className="border border-gray-200 rounded-xl py-5">
          {/* DoctorInfo */}
          <div className="flex items-start justify-between px-4.5">
            {/* DoctorImage and Infos */}
            <div className="flex items-start justify-start gap-3">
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
                  <Stars doctorId={d.id} defaultRate={d.rate} />
                </div>
              </div>

              <div className="flex flex-col items-start justify-center gap-1">
                <h1 className="font-semibold text-slate-700 text-xl">
                  {d.firstName} {d.lastName}
                </h1>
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
                <h5 className="text-sm text-slate-700 font-semibold">
                  حداقل زمان انتظار
                  <span className="text-amber-600 mx-1">
                    {d.leastWaitingHours.toLocaleString("fa")}
                  </span>
                  ساعت
                </h5>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2">
              <ButtonUI className="!bg-gray-100 !text-gray-400 hover:!bg-gray-100 hover:!text-gray-700 !transition-colors !ease-in-out duration-300 !min-w-fit !p-1 !shadow-none !rounded-lg">
                <ICONS.Location className="size-5" />
              </ButtonUI>
              <p className="bg-gray-100 text-gray-500 p-0.5 px-3 shadow-none rounded-lg">
                نزدیک ترین مرکز به شما
              </p>
            </div>
          </div>
          {/* ContactType */}
          <div className="flex flex-1 items-center justify-end space-x-6 px-5">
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

          <Seperator className="my-4" />

          <div className="flex items-center justify-between pl-2 pr-5">
            <span className="space-x-2">
              <span className="p-1 bg-gray-100 text-gray-400 rounded-lg">
                <ICONS.Location className="size-5 inline" />
              </span>
              <p className="inline text-gray-500">آدرس: {d.address}</p>
            </span>
            <p className="text-gray-600 font-semibold p-0.5 px-3 shadow-none rounded-lg">
              دسترسی سریع به آدرس
            </p>
          </div>

          <Seperator className="my-4" />

          <div className="flex items-center justify-between pl-4.5 pr-6">
            <p className="text-gray-500">
              نزدیکترین نوبت حضوری:
              <span> {d.freeDate.toLocaleDateString("fa")}</span>
              {isToday(d.freeDate) ? (
                <span className="text-green-500 mr-1">( نوبت امروز )</span>
              ) : null}
            </p>

            <div className="flex items-center justify-center gap-2">
              <Link href={`/onlineConsultation/${d.id}`}>
                <ButtonUI className="!bg-green-600 hover:!bg-green-500 !text-base !px-5 !py-2">
                  مشاوره آنلاین
                </ButtonUI>
              </Link>
              <Link href={`/reserveTime/${d.id}`}>
                <ButtonUI className="!bg-primary hover:!bg-primary/80 !text-base !px-5 !py-2">
                  نوبت حضوری
                </ButtonUI>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
