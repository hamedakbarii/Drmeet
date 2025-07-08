import Image from "next/image";

import Link from "next/link";
import { IGetDoctorByIdResponse } from "@/services/doctors/models/IGetDoctorByIdResponse";

interface BlogItemProps {
  doctor: IGetDoctorByIdResponse;
}

export const BlogItem = ({ doctor }: BlogItemProps) => {
  // TODO: Bind value with real data
  return (
    <div className="bg-gray-50 shadow-sm w-full sm:max-w-[280] rounded-xl overflow-hidden space-y-3 pb-2">
      <div className="relative sm:w-[280px] h-44">
        <Image
          loading="eager"
          priority
          src={"/images/noPhoto.png"}
          alt="noPhoto"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="px-4 space-y-1">
        <p className="text-gray-600">لورم ایپسوم</p>
        <span className="flex justify-between items-center">
          <span className="text-sm text-gray-400">{`نویسنده : ${doctor.firstName} ${doctor.lastName}`}</span>
          <span className="text-sm text-gray-400">
            {new Date(doctor.birthDate).toLocaleDateString("fa-IR")}
          </span>
        </span>
        <p className="text-gray-500 text-ellipsis line-clamp-3">
          اگر شما یک طراح هستین و یا با طراحی هاي گرافیکی سروکار دارید به متن
          هاي برخورده اید که با نام لورم ایپسوم شناخته .میشوند
        </p>
      </div>

      <div className="text-left pl-5">
        <Link
          href={`/blog/${doctor.id}`}
          className="text-gray-700 hover:text-gray-600 transition-colors duration-300"
        >
          مشاهده
        </Link>
      </div>
    </div>
  );
};
