"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { toPersianDigits } from "@/lib/dateTimeHelper";
import { cn } from "@/lib/cn";

import { IGetCenterDoctorsResponse } from "@/modules/centers/services/models/IGetCenterDoctorsResponse";
import { Gender } from "@/constants/types";
import { ICONS } from "@/constants/icons";

interface DoctorCardProps {
  doctor: IGetCenterDoctorsResponse;
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  const [openCenters, setOpenCenters] = useState<Record<string, boolean>>({});
  const [showFullBio, setShowFullBio] = useState(false);

  const toggleCenter = (centerId: string) => {
    setOpenCenters((prev) => ({ ...prev, [centerId]: !prev[centerId] }));
  };

  const renderGender = (gender: Gender | null) => {
    if (!gender)
      return {
        label: "نامشخص",
        icon: <ICONS.User className="w-3 h-3 inline" />,
      };
    if (gender === Gender.Male)
      return {
        label: "مرد",
        icon: <ICONS.Male className="w-3 h-3 inline text-blue-500" />,
      };
    if (gender === Gender.Female)
      return {
        label: "زن",
        icon: <ICONS.Female className="w-3 h-3 inline text-pink-500" />,
      };
    return { label: "نامشخص", icon: <ICONS.User className="w-3 h-3 inline" /> };
  };

  const formatWebsite = (url: string) => {
    if (!url.startsWith("http")) {
      return `https://${url}`;
    }
    return url;
  };

  const genderData = renderGender(doctor.gender);

  return (
    <div className="w-full max-w-xl shadow-md rounded-lg border border-gray-300 overflow-hidden">
      <div className="flex flex-row items-center gap-4 p-4">
        <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
          {doctor.picture ? (
            <div className="relative size-18 rounded-full overflow-hidden">
              <Image
                fill
                src={
                  doctor.picture
                    ? "data:image/png;base64," + doctor.picture
                    : "/images/noProfile.png"
                }
                alt={doctor.fullName}
              />
            </div>
          ) : (
            <ICONS.User className="w-6 h-6 text-gray-500" />
          )}
        </div>
        <div>
          <Link
            href={`/doctors/${doctor.id}`}
            className="text-lg font-semibold hover:text-secondary transition-colors duration-300"
          >
            {doctor.fullName}
          </Link>
          <p className="text-sm text-gray-500">
            {doctor.expertiseName || "بدون تخصص"}
          </p>
          <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
            جنسیت: {genderData.icon} {genderData.label}
          </p>
        </div>
      </div>

      <hr className="text-gray-300" />

      <div className="p-4 space-y-3 text-sm">
        {doctor.bio && (
          <div className="relative">
            <p
              className={`text-gray-700 ${!showFullBio ? "line-clamp-3" : ""}`}
            >
              {doctor.bio}
            </p>
            {!showFullBio && doctor.bio.length > 150 && (
              <div className="absolute bottom-0 left-0 w-full h-10 bg-gradient-to-t from-white to-transparent flex items-end justify-end pr-2">
                <button
                  onClick={() => setShowFullBio(true)}
                  className="text-blue-500 text-sm hover:underline bg-gray-50 rounded-sm cursor-pointer shadow-sm px-1 py-0.5"
                >
                  بیشتر
                </button>
              </div>
            )}
            {showFullBio && doctor.bio.length > 150 && (
              <div className="flex justify-end mt-2">
                <button
                  onClick={() => setShowFullBio(false)}
                  className="text-blue-500 text-sm hover:underline cursor-pointer"
                >
                  کمتر
                </button>
              </div>
            )}
          </div>
        )}

        <div className="space-y-2">
          {doctor.email && (
            <div className="flex items-center gap-2 text-gray-600">
              <ICONS.Mail className="size-4" />
              <a href={`mailto:${doctor.email}`} className="hover:underline">
                {doctor.email}
              </a>
            </div>
          )}
          {doctor.phoneNumber && (
            <div className="flex items-center gap-2 text-gray-600">
              <ICONS.Call className="size-4" />
              <span>{toPersianDigits(doctor.phoneNumber)}</span>
            </div>
          )}
          {doctor.webSite && (
            <div className="flex items-center gap-2 text-gray-600">
              <ICONS.Globe className="size-4" />
              <a
                href={formatWebsite(doctor.webSite)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                وبسایت
              </a>
            </div>
          )}
        </div>

        <div>
          <h4 className="font-medium text-gray-800 mb-1">مراکز:</h4>
          <ul className="text-gray-600 space-y-2 max-h-32 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
            {doctor.centers.map((c) => (
              <li key={c.centerId}>
                <button
                  onClick={() => toggleCenter(c.centerId)}
                  className="flex items-center gap-2 w-full text-right font-medium hover:text-gray-800"
                >
                  {c.name}
                  {c.departments.length > 0 && (
                    <ICONS.ChevronUp
                      className={cn(
                        "size-4 transition-transform duration-300",
                        openCenters[c.centerId] && "rotate-180"
                      )}
                    />
                  )}
                </button>
                {openCenters[c.centerId] && c.departments.length > 0 && (
                  <ul className="list-disc list-inside text-xs text-gray-500 mt-1 ml-4 space-y-1">
                    {c.departments.map((d) => (
                      <li key={d.id}>{d.name}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
