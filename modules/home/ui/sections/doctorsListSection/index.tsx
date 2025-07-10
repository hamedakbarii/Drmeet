import { doctors } from "@/constants/fakeData";
import React from "react";
import { DoctorCard } from "./components/doctorCard";
import Link from "next/link";

export const DoctorsListSection = () => {
  return (
    <div className="bg-[#E4E4E4] pt-24 pb-10 space-y-10">
      <h2 className="text-center text-2xl">پزشکان همراه شما</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Active Doctors */}
        <div className="space-y-5 w-full max-w-3xl mx-auto">
          <h3 className=" text-gray-500 text-center">فعال‌ترین پزشکان</h3>

          <div className="space-y-2">
            {doctors.slice(0, 5).map((d) => (
              <DoctorCard key={d.id} doctor={d} />
            ))}
          </div>

          <Link
            href="/doctors?activeDoctor=true"
            className="block mx-auto w-fit p-2 px-4 text-white bg-secondary hover:bg-secondary/70 rounded-xl transition duration-200"
          >
            لیست فعال‌ترین پزشکان
          </Link>
        </div>
        {/* Newest Doctors */}
        <div className="space-y-5 w-full max-w-3xl mx-auto">
          <h3 className=" text-gray-500 text-center">جدیدترین پزشکان</h3>

          <div className="space-y-2">
            {doctors.slice(0, 5).map((d) => (
              <DoctorCard key={d.id} doctor={d} />
            ))}
          </div>

          <Link
            href="/doctors?newAddedDoctor=true"
            className="block mx-auto w-fit p-2 px-4 text-white bg-secondary hover:bg-secondary/70 rounded-xl transition duration-200"
          >
            لیست جدیدترین پزشکان
          </Link>
        </div>
      </div>
    </div>
  );
};
