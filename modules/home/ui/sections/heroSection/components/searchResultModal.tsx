"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@mui/material";
import qs from "query-string";

import { getDoctorsSelectList } from "@/modules/doctors/services";
import { cn } from "@/lib/cn";

import { SearchParamsTypes } from "@/constants/types";
import { IGetDoctorsSelectListResponse } from "@/modules/doctors/services/models/IGetDoctorsSelectListResponse";

interface SearchResultModalProps {
  categoryType: string;
  params?: SearchParamsTypes;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

const SearchResultLoading = () => {
  return (
    <div className="mr-auto w-full max-h-[400px] overflow-y-auto bg-white rounded-xl space-y-4 shadow-sm absolute z-10">
      <div className="p-2 space-y-1">
        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={index}
            className={cn(
              "hover:bg-gray-50 transition-all duration-300 flex items-center justify-between px-2 py-1 gap-5 relative z-0",
              index !== 6 && "border-b border-b-gray-300"
            )}
          >
            <div className="relative">
              <Skeleton
                variant="circular"
                className="!size-9 !p-0 !m-0 rounded-full"
              />
            </div>
            <Skeleton
              variant="rectangular"
              className="!w-full !rounded-xl !py-3"
            />

            <div className="flex items-center gap-1">
              <Skeleton variant="rectangular" className="!size-6 !invisible" />
            </div>
          </div>
        ))}
      </div>
      <div className="sticky bottom-0 z-10 flex items-center justify-center w-full bg-gray-50 py-2">
        <Skeleton variant="rectangular" className="!w-20 !h-9 mx-auto" />
      </div>
    </div>
  );
};

export const SearchResultModal = ({
  categoryType,
  params,
}: SearchResultModalProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<IGetDoctorsSelectListResponse | null>(null);
  console.log(categoryType);

  const getDoctorsList = async () => {
    try {
      setIsLoading(true);

      const data = await getDoctorsSelectList({
        Q: params?.q,
        CityId: params?.cityId ? Number(params.cityId) : undefined,
        ExpertiseId: params?.expertiseId
          ? Number(params?.expertiseId)
          : undefined,
      });
      if (!data) return;

      return setData(data);
    } catch (error) {
      console.log("ERROR_IN_GET_DOCTOR_LIST", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getDoctorsList();
  }, [params]);

  const url = qs.stringifyUrl(
    {
      url: "/doctors",
      query: {
        [categoryType]: Object.values(params || {})[0],
      },
    },
    {
      skipNull: true,
      skipEmptyString: true,
    }
  );

  if (isLoading) return <SearchResultLoading />;

  return (
    <div className="mr-auto w-full max-h-[400px] overflow-y-auto bg-white rounded-xl space-y-4 shadow-sm absolute z-10">
      <div className="p-2 space-y-1">
        {(data?.list || []).length > 0 ? (
          data?.list.map((item, index) => (
            <Link
              key={item.id}
              href={`/doctors/${item.id}`}
              className={cn(
                "hover:bg-gray-50 transition-all duration-300 flex items-center justify-between px-2 gap-5 relative z-0",
                index !== data.list.length - 1 && "border-b border-b-gray-300"
              )}
            >
              <div className="relative size-10">
                <Image
                  fetchPriority="low"
                  src={BASE_URL + item.picture}
                  alt="doctorPicture"
                  fill
                  unoptimized
                />
              </div>
              <p>{item.fullName}</p>
              <div className="flex items-center gap-1">
                <button className="invisible"></button>
              </div>
            </Link>
          ))
        ) : (
          <div className="py-2">
            <p className="font-semibold">پزشک با مشخصات وارد شده یافت نشد.</p>
          </div>
        )}
      </div>
      <div className="sticky bottom-0 z-10 flex items-center justify-center w-full bg-gray-50 py-2">
        <Link
          href={url}
          className="text-primary border-2 border-primary px-2 py-1 rounded-lg hover:bg-white/80 hover:text-primary/80 transition-colors ease-in-out duration-300"
        >
          نمایش همه
        </Link>
      </div>
    </div>
  );
};
