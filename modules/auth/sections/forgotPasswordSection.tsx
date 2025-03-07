import Link from "next/link";
import Image from "next/image";

import { ButtonUI } from "@/components/ui/buttonUI";

import { ForgotPasswordForm } from "../components/forgotPasswordForm";

export const ForgotPasswordSection = () => {
  return (
    <div className="bg-white w-full max-w-sm md:max-w-xl lg:max-w-4xl xl:max-w-4xl 2xl:max-w-6xl rounded-xl p-3 shadow-xl">
      <div className="flex items-center justify-between">
        {/* Form section */}
        <div className="space-y-2 h-full w-full max-w-sm lg:max-w-xs mx-auto">
          <div className="relative w-[100px] h-[120px] mx-auto">
            <Image
              priority
              src="/images/logo.png"
              alt="logo"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            />
          </div>
          <ForgotPasswordForm />
          <div className="flex flex-row items-center justify-between">
            <Link href="/login">
              <ButtonUI className="!shadow-none !bg-transparent hover:!bg-gray-50 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2">
                ورود
              </ButtonUI>
            </Link>
            <div className="hidden lg:block w-0.5 h-4 bg-gray-500" />
            <Link href="/register">
              <ButtonUI className="!shadow-none !bg-transparent hover:!bg-gray-50 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2">
                ثبت نام
              </ButtonUI>
            </Link>
          </div>
        </div>
        {/* Image section */}
        <div className="hidden lg:block relative w-[500px] h-[350px]">
          <Image
            priority
            src={"/images/forgetPassword.png"}
            alt="login"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            fill
            className="object-fill"
          />
        </div>
      </div>
    </div>
  );
};
