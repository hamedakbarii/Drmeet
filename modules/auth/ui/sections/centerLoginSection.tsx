import Link from "next/link";
import Image from "next/image";

import { CenterLoginForm } from "../components/centerLoginForm";

export const CenterLoginSection = () => {
  return (
    <div className="h-full flex items-center justify-between">
      {/* Image section */}
      <div className="hidden relative w-[500px] h-[550px] border border-black rounded-sm lg:flex items-center justify-center">
        در دست اقدام...
        {/* <Image
          loading="eager"
          priority
          src={"/images/login.png"}
          alt="login"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          fill
          className="object-fill"
        /> */}
      </div>
      {/* Form section */}
      <div className="space-y-2 w-full max-w-sm mx-auto">
        <div className="relative w-[70px] h-[80px]">
          <Image
            loading="eager"
            priority
            src="/images/logo.png"
            alt="logo"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          />
        </div>
        <div className="space-y-1">
          <p className="text-2xl font-bold">به دکترمیت خوش آمدید!</p>
          <small className="text-base">جزئیات خود را وارد کنید</small>
        </div>
        <div className="my-3">
          <CenterLoginForm />
        </div>
        <div className="flex justify-between mt-5">
          <div className="flex items-center gap-1 text-sm">
            <p>حساب کابری ندارید</p>
            <Link href="/register/center" className="text-primary hover:underline">
              ثبت نام کردن
            </Link>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Link href="/login" className="text-primary hover:underline">
              ورود بیماران
            </Link>
            <span className="h-4 w-0.5 bg-gray-300" />
            <Link href="/login/doctor" className="text-primary hover:underline">
              ورود پزشکان
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
