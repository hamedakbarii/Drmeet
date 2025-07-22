import { questionAnswerList } from "@/constants/fakeData";
import Link from "next/link";
import React from "react";
import Image from "next/image";
import { QuestionAnswerItem } from "./questionAnswerItem";

export const QuestionAnswer = () => {
  return (
    <section className="my-10 relative p-10 pb-32 lg:pt-32 lg:pb-60 bg-[#EFEFEF] flex flex-col md:flex-row items-center justify-evenly gap-5">
      <div className="space-y-3 w-full max-w-sm">
        <h2 className="text-4xl text-primary">سوالات متداول</h2>
        <p className="text-2xl text-secondary">اغلب سوالات پرسیده شده</p>

        <p className="text-justify text-base">
          اگر شما یک طراح هستین و یا با طراحی های گرافیکی سروکار دارید به متن
          های برخورده اید که با نام لورم ایپسوم شناخته می‌شوند. لورم ایپسوم یا
          طرح‌نما (به انگلیسی: Lorem ipsum) متنی ساختگی و بدون معنی است که برای
          امتحان فونت و یا پر کردن فضا در یک طراحی گرافیکی و
        </p>

        <Link
          href="/join-us"
          className="block w-fit p-2 px-3.5 text-gray-50 bg-primary hover:bg-primary/80 rounded-xl"
        >
          به ما بپیوندید
        </Link>
      </div>

      <div className="space-y-6 w-full max-w-4xl">
        {questionAnswerList.map((qa) => (
          <QuestionAnswerItem
            key={qa.id}
            title={qa.title}
            subTitle={qa.subTitle}
          />
        ))}
      </div>

      {/* Addvertisement Box */}
      <div className="absolute -bottom-[200px] lg:-bottom-[380px] h-[280px] lg:h-[500px] w-11/12 lg:w-3/4 rounded-xl bg-[#d8d8d8]">
        <div className="relative h-[280px] lg:h-[500px] w-full">
          <Image
            src={"/images/advertisement.svg"}
            alt="advertisementImage"
            fill
            className="object-fill lg:object-cover"
          />
        </div>
      </div>
    </section>
  );
};
