import Image from "next/image";
import Link from "next/link";

import { PatientRegisterForm } from "../components/patientRegisterForm";

interface PatientRegisterSectionProps {
  nationalCode?: string;
}

export const PatientRegisterSection = ({
  nationalCode,
}: PatientRegisterSectionProps) => {
  return (
    <div className="flex items-center justify-between h-full">
      {/* Image section */}
      <div className="hidden relative w-[550px] h-[550px]  rounded-sm lg:flex items-center justify-center overflow-hidden">
        <Image
          loading="eager"
          priority
          src={"/images/patientRegister.png"}
          alt="login"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          fill
          className="object-contain"
        />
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
        <div className="!space-y-1">
          <p className="text-2xl font-bold">ثبت نام بیماران در دکترمیت</p>
          <small className="text-base">اطلاعات خود را وارد کنید</small>
        </div>
        <div>
          <PatientRegisterForm nationalCode={nationalCode} />
        </div>

        <div className="space-y-3">
          <p className="text-sm text-justify">
            با تأیید ایمیل خود، شما با&nbsp;
            <Link
              href="/terms"
              className="font-semibold hover:text-primary transition-colors duration-300"
            >
              شرایط خدمات ما موافقت می‌کنید و سیاست حفظ حریم خصوصی
            </Link>
            &nbsp;ما را خوانده و متوجه شده‌اید.
          </p>

          <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-3 sm:gap-0 mt-5">
            <div className="flex items-center gap-1 text-sm">
              <p>قبلاً حساب کاربری دارید؟</p>
              <Link href="/login" className="text-primary hover:underline">
                وارد شوید
              </Link>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Link
                href="/register/doctor"
                className="text-primary hover:underline"
              >
                ثبت نام پزشکان
              </Link>
              <span className="h-4 w-0.5 bg-gray-300" />
              <Link
                href="/register/center"
                className="text-primary hover:underline"
              >
                ثبت نام مراکز
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
