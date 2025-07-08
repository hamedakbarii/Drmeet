import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ErrorBoundary } from "react-error-boundary";
import { Skeleton } from "@mui/material";

import { Doctor_Services } from "@/services/doctors";

import { SearchParamsTypes } from "@/constants/types";
import { cn } from "@/lib/cn";

interface SearchResultModalProps {
  params?: SearchParamsTypes;
}

export const SearchResultModal = ({ params }: SearchResultModalProps) => {
  const key = Object.keys(params || {}).filter((p) => !!p)[0];

  if (!key) return null;

  return (
    <Suspense key={key} fallback={<SearchResultLoading />}>
      <ErrorBoundary
        fallback={
          <div className="mr-auto w-full max-w-xl h-[400px] overflow-y-auto bg-white rounded-xl space-y-4 shadow-sm">
            <p className="text-rose-600">
              مشکلی پیش آمده بعداٌ دوباره امتحان کنید
            </p>
          </div>
        }
      >
        <SearchResultModalSuspense params={params} />
      </ErrorBoundary>
    </Suspense>
  );
};

const SearchResultLoading = () => {
  return (
    <div className="mr-auto w-full max-w-xl max-h-[400px] overflow-y-auto bg-white rounded-xl space-y-4 shadow-sm">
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

const SearchResultModalSuspense = async ({
  params,
}: SearchResultModalProps) => {
  const { getDoctorsSelectList } = new Doctor_Services();

  const { data } = await getDoctorsSelectList({
    Q: params?.q,
    CityId: params?.cityId,
  });

  return (
    <div className="mr-auto w-full max-w-xl max-h-[400px] overflow-y-auto bg-white rounded-xl space-y-4 shadow-sm">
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
                  src={"data:image/png;base64," + item.picture}
                  alt="doctorPicture"
                  fill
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
          href="/doctors"
          className="text-primary border-2 border-primary px-2 py-1 rounded-lg hover:bg-white/80 hover:text-primary/80 transition-colors ease-in-out duration-300"
        >
          نمایش همه
        </Link>
      </div>
    </div>
  );
};
