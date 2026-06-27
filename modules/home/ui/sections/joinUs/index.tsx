import Image from "next/image";
import Link from "next/link";
import React from "react";

export const JoinUs = () => {
  return (
    <section className="py-44 lg:p-44 flex flex-col items-center justify-center">
      <h2 className="p-3 rounded-xl bg-[#8CC6EE] text-gray-50 w-44 text-center mb-10">
        به ما بپیوندید
      </h2>

      <div className="flex flex-col md:flex-row items-center gap-2">
        <Link
          href="/register"
          className="order-2 md:order-none p-2 md:p-4 px-7 md:pl-16 text-center rounded-xl md:rounded-l-none bg-[#019CE3] hover:opacity-70 transition-all text-gray-50"
        >
          ثبت نام بیماران
        </Link>

        <div className="order-1 md:order-none relative w-[300px] h-[240px] md:w-[400px] lg:w-[600px] lg:h-[450px]">
          <Image
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            src="/images/joinUs.svg"
            alt="HealthImage"
          />
        </div>

        <Link
          href="/register/doctor"
          className="order-2 md:order-none p-2 md:p-4 px-7 md:pr-16 text-center rounded-xl md:rounded-r-none bg-[#019CE3] hover:opacity-70 transition-all text-gray-50"
        >
          ثبت نام پزشکان
        </Link>
      </div>

      <Link
        href="/register/center"
        className="order-2 md:order-none p-2 md:p-4 px-7 w-[155px] md:w-44 text-center rounded-xl bg-[#019CE3] hover:opacity-70 transition-all text-gray-50 mt-2 md:mt-0"
      >
        ثبت نام مراکز
      </Link>
    </section>
  );
};
