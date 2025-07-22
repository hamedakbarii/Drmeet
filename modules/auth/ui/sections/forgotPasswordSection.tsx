import Link from "next/link";
import Image from "next/image";

import { ForgotPasswordForm } from "../components/forgotPasswordForm";

export const ForgotPasswordSection = () => {
  return (
    <div className="flex items-center justify-between h-full">
      {/* Image section */}
      <div className="hidden relative w-[500px] h-[550px] border border-black rounded-sm lg:flex items-center justify-center">
        در دست اقدام...
        {/* <Image
          loading="eager"
          priority
          src={"/images/forgetPassword.png"}
          alt="login"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          fill
          className="object-fill"
        /> */}
      </div>
      {/* Form section */}
      <div className="space-y-2 w-full max-w-sm mx-auto">
        <div className="relative w-[100px] h-[120px]">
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
          <p className="text-2xl font-bold">رمز عبور خود را فراموش کرده‌اید؟</p>
          <small className="text-base">
            شماره موبایلی که هنگام عضویت استفاده کردید را وارد کنید تا کد چهار
            رقمی برایتان ارسال شود
          </small>
        </div>
        <div className="my-3">
          <ForgotPasswordForm />
        </div>
        <div className="flex items-center gap-1 text-sm mt-4">
          بازگشت به
          <Link href="/login" className="text-primary hover:underline">
            ورود
          </Link>
        </div>
      </div>
    </div>
  );
};
