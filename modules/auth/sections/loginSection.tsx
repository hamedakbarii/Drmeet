import Link from "next/link";
import Image from "next/image";

import { ButtonUI } from "@/components/ui/buttonUI";

import { LoginForm } from "../components/loginForm";

export const LoginSection = () => {
  return (
    <div className="h-full flex items-center justify-between">
      {/* Form section */}
      <div className="space-y-2 w-full max-w-sm lg:max-w-xs mx-auto">
        <div className="relative w-[100px] h-[120px] mx-auto">
          <Image
            loading="eager"
            priority
            src="/images/logo.png"
            alt="logo"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          />
        </div>
        <LoginForm />
        <div className="flex flex-row items-center justify-between gap-5">
          <Link href="/forgotPassword" className="w-full lg:w-fit">
            <ButtonUI className="!w-full lg:!w-fit !shadow-none !bg-transparent hover:!bg-gray-50 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2">
              بازیابی رمز عبور
            </ButtonUI>
          </Link>
          <div className="block w-0.5 h-4 bg-gray-500" />
          <Link href="/register" className="w-full lg:w-fit">
            <ButtonUI className="!w-full lg:!w-fit !shadow-none !bg-transparent hover:!bg-gray-50 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2">
              ثبت نام
            </ButtonUI>
          </Link>
        </div>
      </div>
      {/* Image section */}
      <div className="hidden lg:block relative w-[500px] h-[450px]">
        <Image
          loading="eager"
          priority
          src={"/images/login.png"}
          alt="login"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          fill
          className="object-fill"
        />
      </div>
    </div>
  );
};
