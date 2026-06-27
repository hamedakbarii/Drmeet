import Image from "next/image";
import React from "react";

export const InfoSection = () => {
  return (
    <section className="py-3 px-2 lg:px-[75px] my-16">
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
        <div className="w-full max-w-sm space-y-2 text-center px-4">
          <h2 className="text-3xl text-amber-500">
            {`خدمات ${(24).toLocaleString("fa-IR")} ساعته`}
          </h2>
          <p className="text-lg">
            خدمات مشاوره پزشکی در DrMeet به‌صورت شبانه‌روزی در اختیار شماست
          </p>
          <p className="text-gray-500 text-base text-justify">
            چه در نیمه‌شب و چه در ساعات کاری، پزشکان آماده پاسخ‌گویی به نیازهای
            درمانی شما هستند. با حذف محدودیت‌های زمانی و مکانی، می‌توانید در هر
            لحظه به خدمات تخصصی دسترسی داشته باشید. دیگر نیازی به انتظار در صف
            یا حضور فیزیکی نیست؛ ارتباط با پزشک تنها با چند کلیک فراهم است. هدف
            ما ارائه آرامش خاطر در سریع‌ترین زمان ممکن است.
          </p>
        </div>
      </div>
    </section>
  );
};
