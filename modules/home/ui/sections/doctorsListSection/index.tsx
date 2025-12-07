import Link from "next/link";

import { DoctorsList, DoctorsListSkeleton } from "./components/doctorsList";
import { OrderByType } from "@/constants/enums/orderByType";
import { Suspense } from "react";

export const DoctorsListSection = () => {
  return (
    <section className="bg-[#E4E4E4] pt-24 pb-10 lg:py-58 space-y-10 px-2">
      <h2 className="text-center text-2xl">پزشکان همراه شما</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Active Doctors */}
        <div className="space-y-5 w-full max-w-3xl mx-auto">
          <h3 className=" text-gray-500 text-center">فعال‌ترین پزشکان</h3>

          <Suspense fallback={<DoctorsListSkeleton />}>
            <DoctorsList OrderByType={OrderByType.Active} />
          </Suspense>

          <Link
            href={`/doctors?orderByType=${OrderByType.Active}`}
            className="block mx-auto w-fit p-2 px-4 text-white bg-secondary hover:bg-secondary/70 rounded-xl transition duration-200"
          >
            لیست فعال‌ترین پزشکان
          </Link>
        </div>
        {/* Newest Doctors */}
        <div className="space-y-5 w-full max-w-3xl mx-auto">
          <h3 className=" text-gray-500 text-center">جدیدترین پزشکان</h3>

          <Suspense fallback={<DoctorsListSkeleton />}>
            <DoctorsList OrderByType={OrderByType.Newest} />
          </Suspense>

          <Link
            href={`/doctors?orderByType=${OrderByType.Newest}`}
            className="block mx-auto w-fit p-2 px-4 text-white bg-secondary hover:bg-secondary/70 rounded-xl transition duration-200"
          >
            لیست جدیدترین پزشکان
          </Link>
        </div>
      </div>
    </section>
  );
};
