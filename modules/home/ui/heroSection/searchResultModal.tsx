import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import Link from "next/link";
import qs from "query-string";
import { Skeleton } from "@mui/material";

import { GetDoctorResponse } from "@/modules/doctors/service/interface/IDoctor";

import { doctors as fakeDoctors } from "@/constants/fakeData";
import { SearchParamsTypes } from "@/constants/types";

interface SearchResultModalProps {
  params: SearchParamsTypes;
}

export const SearchResultModal = ({ params }: SearchResultModalProps) => {
  const key = Object.keys(params).filter((p) => !!p)[0];

  if (!key) return null;

  return (
    <Suspense key={key} fallback={<SearchResultLoading />}>
      <ErrorBoundary fallback={<p>مشکلی پیش آمده بعداٌ دوباره امتحان کنید</p>}>
        <SearchResultModalSuspense params={params} />
      </ErrorBoundary>
    </Suspense>
  );
};

const SearchResultLoading = () => {
  return (
    <div className="min-h-14 bg-gray-50 rounded-xl w-full space-y-4 p-4">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center justify-between px-2 gap-5"
        >
          <Skeleton variant="circular" className="!w-10 !h-10 rounded-full" />
          <Skeleton
            variant="rectangular"
            className="!w-full !rounded-xl !py-5"
          />
          <div className="flex items-center gap-1">
            <Skeleton variant="rectangular" className="!size-6" />
            <Skeleton variant="rectangular" className="!size-6" />
          </div>
        </div>
      ))}
      <Skeleton variant="rectangular" className="!w-16 !h-7 mx-auto" />
    </div>
  );
};

const SearchResultModalSuspense = async ({
  params,
}: SearchResultModalProps) => {
  const { doctors: data } = await new Promise<{ doctors: GetDoctorResponse[] }>(
    (resolve) => {
      setTimeout(() => {
        resolve({ doctors: fakeDoctors });
      }, 3000);
    }
  );

  const url = qs.stringifyUrl(
    {
      url: "/doctors",
      query: {
        ...params,
      },
    },
    {
      skipNull: true,
      skipEmptyString: true,
    }
  );

  return (
    <div className="min-h-14 bg-gray-100 rounded-xl w-full space-y-4 p-4">
      {Array.from({ length: data.length }).map((_, index) => (
        <div
          key={index}
          className="flex items-center justify-between px-2 gap-5"
        >
          <Skeleton variant="circular" className="!w-10 !h-10 rounded-full" />
          <Skeleton
            variant="rectangular"
            className="!w-full !rounded-xl !py-5"
          />
          <div className="flex items-center gap-1">
            <Skeleton variant="rectangular" className="!size-6" />
            <Skeleton variant="rectangular" className="!size-6" />
          </div>
        </div>
      ))}

      <Link
        href={url}
        className="text-primary border-2 border-primary px-2 py-1 rounded-lg bg-transparent hover:bg-white/80 hover:text-primary/80 transition-colors ease-in-out duration-300"
      >
        نمایش همه
      </Link>
    </div>
  );
};
