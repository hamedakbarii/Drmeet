import { categoriesList } from "@/constants/fakeData";
import React from "react";
import { CategoryCard } from "./components/categoryCard";
import Link from "next/link";
import Image from "next/image";

export const CategorySection = () => {
  return (
    <div className="bg-[#f0f0f0] relative mt-56 pt-[530px] md:pt-[350px] lg:pt-[200px] pb-64 lg:pb-24 xl:pb-[100px]">
      <div className="absolute -top-36 right-1/2 translate-x-1/2 w-full max-w-11/12 flex flex-col-reverse lg:flex-row items-center justify-between bg-gradient-to-r from-secondary to-primary rounded-xl py-2 px-6 lg:p-10">
        <div className="w-full max-w-xs md:max-w-xl  2xl:max-w-5xl space-y-2">
          <h2 className="text-2xl text-white text-center lg:text-right">
            مشاوره پزشکان
          </h2>
          <p className="text-gray-200 text-sm text-justify">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
            استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز،
            و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای
            زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و
            متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان
            رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد
            کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه
            راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل
            حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود
            طراحی اساسا مورد استفاده قرار گیرد.
          </p>
          <Link
            href="/doctors"
            className="inline-block text-sm p-2 px-4 rounded-xl bg-white hover:bg-white/90 transition-colors duration-200 ease-in-out"
          >
            مشاهده لیست پزشکان
          </Link>
        </div>
        <div className="relative size-52 xl:ml-20">
          <Image
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            fill
            src="/images/health.png"
            alt="HealthImage"
          />
        </div>
      </div>
      <div className="w-full max-w-6xl mx-auto space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {categoriesList.map((item) => (
            <CategoryCard
              key={item.id}
              title={item.title}
              imageSrc={item.imageSrc}
            />
          ))}
        </div>
      </div>

      <div className="absolute -bottom-10 right-1/2 translate-x-1/2 w-full max-w-full lg:max-w-3/4 mx-auto flex flex-col lg:flex-row justify-evenly items-center gap-4 px-2">
        <div className="relative rounded-[30px] bg-[#005EBD] flex items-center gap-2 py-3 px-2 lg:px-4 lg:pl-6 w-full md:w-fit">
          <div className="size-12 rounded-full bg-[#9EECF9]" />
          <p className="text-center w-11/12 md:w-fit text-white">
            تضمین بازگشت وجه و رضایت کاربران
          </p>
        </div>
        <div className="relative rounded-[30px] bg-[#005EBD] flex items-center gap-2 py-3 px-2 lg:px-4 lg:pl-6 w-full md:w-fit">
          <div className="size-12 rounded-full bg-[#9EECF9]" />
          <p className="text-center w-11/12 md:w-fit text-white">
            صرفه جویی در زمان و هزینه
          </p>
        </div>
        <div className="relative rounded-[30px] bg-[#005EBD] flex items-center gap-2 py-3 px-2 lg:px-4 lg:pl-6 w-full md:w-fit">
          <div className="size-12 rounded-full bg-[#9EECF9]" />
          <p className="text-center w-11/12 md:w-fit text-white">
            مشاوره با پزشکان متعهد
          </p>
        </div>
      </div>
    </div>
  );
};
