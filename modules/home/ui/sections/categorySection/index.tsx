import Link from "next/link";
import Image from "next/image";

import { CategoryCard } from "./components/categoryCard";

import { categoriesList } from "@/constants/fakeData";

export const CategorySection = () => {
  return (
    <section className="bg-[#f0f0f0] relative mt-56 pt-[530px] md:pt-[350px] lg:pt-[200px] pb-64 lg:pb-24 xl:pb-[100px]">
      <div className="absolute -top-36 right-1/2 translate-x-1/2 w-full max-w-11/12 flex flex-col-reverse lg:flex-row items-center justify-evenly bg-gradient-to-r from-secondary to-primary rounded-xl py-2 px-6 lg:p-10">
        <div className="w-full max-w-xs md:max-w-xl 2xl:max-w-5xl space-y-2">
          <h2 className="text-2xl text-white text-center lg:text-right">
            مشاوره پزشکان
          </h2>
          <p className="text-gray-200 text-base text-justify">
            با دسترسی سریع و شفاف به لیست پزشکان، می‌توانید پزشک مناسب خود را بر
            اساس تخصص، زمان‌های آزاد و نظرات بیماران انتخاب نمایید. تمامی
            اطلاعات مورد نیاز برای تصمیم‌گیری در اختیار شما قرار دارد و
            مشاوره‌ها به‌صورت آنلاین، ایمن و در محیطی کاملاً محرمانه انجام
            می‌شوند. در DrMeet، تجربه‌ای حرفه‌ای و قابل‌اعتماد از مشاوره پزشکی
            را تجربه خواهید کرد.
          </p>
          <Link
            rel="canonical"
            href="/doctors"
            className="inline-block text-sm p-2 px-4 rounded-xl bg-white hover:bg-white/90 transition-colors duration-200 ease-in-out"
          >
            مشاهده لیست پزشکان
          </Link>
        </div>
        <div className="xl:ml-20">
          <Image
            width={200}
            height={200}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            className="aspect-square"
            src="/images/health.png"
            alt="HealthImage"
          />
        </div>
      </div>
      <div className="w-full max-w-6xl mx-auto space-y-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-start gap-10 px-3">
        {categoriesList.map((item) => (
          <CategoryCard
            key={item.id}
            title={item.title}
            imageSrc={item.imageSrc}
            alt={item.alt}
          />
        ))}
      </div>

      <div className="absolute -bottom-10 right-1/2 translate-x-1/2 w-full max-w-full lg:max-w-3/4 mx-auto flex flex-col lg:flex-row justify-evenly items-center gap-4 px-2">
        <div className="relative rounded-[30px] bg-[#005EBD] flex items-center gap-2 py-3 px-2 lg:px-4 lg:pl-6 w-full md:w-fit xl:min-w-xs">
          <div className="size-12 rounded-full bg-[#9EECF9]" />
          <p className="text-center w-11/12 md:w-fit text-white">
            بارگذاری مدارک پزشکی
          </p>
        </div>
        <div className="relative rounded-[30px] bg-[#005EBD] flex items-center gap-2 py-3 px-2 lg:px-4 lg:pl-6 w-full md:w-fit xl:min-w-xs">
          <div className="size-12 rounded-full bg-[#9EECF9]" />
          <p className="text-center w-11/12 md:w-fit text-white">
            اتصال با پارسیزطب
          </p>
        </div>
        <div className="relative rounded-[30px] bg-[#005EBD] flex items-center gap-2 py-3 px-2 lg:px-4 lg:pl-6 w-full md:w-fit xl:min-w-xs">
          <div className="size-12 rounded-full bg-[#9EECF9]" />
          <p className="text-center w-11/12 md:w-fit text-white">
            صدور نسخه الکترونیک
          </p>
        </div>
      </div>
    </section>
  );
};
