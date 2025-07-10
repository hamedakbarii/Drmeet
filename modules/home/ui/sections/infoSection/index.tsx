import Image from "next/image";
import React from "react";

export const InfoSection = () => {
  return (
    <div className="py-3 px-2 lg:px-[75px] my-16">
      <div className="flex flex-col lg:flex-row items-center justify-evenly">
        <div className="relative w-[300px] h-[240px] md:w-[400px] lg:w-[600px] lg:h-[400px]">
          <Image
            fill
            className="object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            src="/images/info.svg"
            alt="HealthImage"
          />
        </div>
        <div className="w-full max-w-sm space-y-2 text-center">
          <h2 className="text-2xl text-amber-500">
            {`خدمات ${(24).toLocaleString("fa-IR")} ساعته`}
          </h2>
          <p className="text-sm">ما بالاترین سطح مراقبت را ارائه میدهیم</p>
          <p className="text-gray-500 text-sm text-justify">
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
        </div>
      </div>
    </div>
  );
};
