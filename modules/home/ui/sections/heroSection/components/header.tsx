import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import Grid from "@mui/material/Grid2";
import { Box, Skeleton } from "@mui/material";

import { AuthButtons } from "@/modules/doctors/ui/components/authButtons";

import SearchInput from "./searchInput";

import { ICONS } from "@/constants/icons";

export const Header = () => {
  const version = process.env.NEXT_PUBLIC_APP_VERSION;

  return (
    <div className="relative w-full flex flex-1 !flex-col lg:!flex-row justify-between !gap-5 !px-2 2xl:!pl-36 h-[950px]">
      <Grid className="w-full lg:w-1/2 flex flex-1 items-center justify-center">
        <Grid className="flex flex-col items-center justify-center gap-2 mt-10 sm:mt-0">
          <Image
            loading="eager"
            priority
            alt="logo"
            src="/images/drmeet.png"
            width={200}
            height={200}
            style={{
              width: "auto",
              height: "auto",
            }}
          />
          <Link rel="canonical" href="/doctors" className="inline-block w-full">
            <div className="text-center shadow-none relative group bg-[#019CE3] text-white border border-[#019CE3] py-2 text-[15px] font-semibold rounded-xl">
              <ICONS.ChevronRight className="size-5 absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              نمایش کل پزشکان
            </div>
          </Link>
          <Link rel="canonical" href="/centers" className="inline-block w-full">
            <div className="text-center shadow-none relative group bg-gray-50 hover:bg-gray-50/70 hover:text-primary/80 hover:border-primary/80 text-[#019CE3] border border-[#019CE3] font-semibold text-[15px] py-2 rounded-xl">
              <ICONS.ChevronRight className="size-5 absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              لیست مراکز
            </div>
          </Link>
          {/* TODO: Add Poll Page */}
          {/* <Link  href="/" className="inline-block w-full">
            <div className="text-center shadow-none relative group bg-gray-50 hover:bg-gray-50/70 hover:text-primary/80 hover:border-primary/80 text-primary border border-primary font-semibold text-[15px] py-2 rounded-xl">
              <ICONS.ChevronRight className="size-5 absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              نظردهی به پزشک
            </div>
          </Link> */}
          <Link rel="canonical" href="/blogs" className="inline-block w-full">
            <div className="text-center shadow-none relative group bg-gray-50 hover:bg-gray-50/70 hover:text-[#019CE3]  text-[#019CE3] border border-[#019CE3] font-semibold text-[15px] py-2 rounded-xl">
              <ICONS.ChevronRight className="size-5 absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              مقالات
            </div>
          </Link>
          <div className="absolute bottom-0 text-center shadow-none group text-gray-500 font-semibold text-[15px] py-2 rounded-xl">
            <span>نسخه: </span>
            <span>{version}</span>
          </div>
        </Grid>
      </Grid>

      <Grid className="w-full lg:w-3/5 lg:pl-16 !h-full">
        <Box className="bg-[#019CE3] pt-10 lg:pt-48 px-10 mx-3 lg:px-24 pb-10 lg:pb-14 rounded-[3rem] lg:!rounded-b-[3rem] lg:!rounded-t-[0rem] text-center h-96 lg:h-11/12 flex flex-col justify-evenly">
          <div className="flex flex-col items-center">
            <h1 className="text-white text-[1rem] lg:text-[1.5rem] mb-4 font-bold">
              در هر زمان و هر مکان، خدمات پزشکی در دسترس شماست
            </h1>

            <p className="text-white text-sm lg:text-base mb-4 max-w-xl text-center">
              بدون نیاز به مراجعه حضوری، با پزشک موردنظر خود تماس ویدیویی یا
              صوتی برقرار کنید. مشاوره‌ای ایمن، خصوصی و در دسترس را به‌سادگی از
              خانه تجربه نمایید.
            </p>
          </div>

          <Suspense
            fallback={<Skeleton className="!p-2 !rounded-xl !w-full" />}
          >
            <SearchInput />
          </Suspense>
        </Box>
      </Grid>

      <div className="absolute top-3 left-5 flex gap-2">
        <AuthButtons />
      </div>
    </div>
  );
};
